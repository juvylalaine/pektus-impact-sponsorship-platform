
-- Pektus: Cross-device support pledge recovery
-- Creates secure temporary pledge storage.
-- Existing support interactions are preserved.

BEGIN;

-- 1. Add currency tracking to permanent support interactions.
-- Existing records retain GBP as their recorded currency.

ALTER TABLE public.support_interactions
ADD COLUMN IF NOT EXISTS currency_code TEXT NOT NULL DEFAULT 'GBP';

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'support_interactions_currency_code_format'
          AND conrelid = 'public.support_interactions'::regclass
    ) THEN
        ALTER TABLE public.support_interactions
        ADD CONSTRAINT support_interactions_currency_code_format
        CHECK (currency_code IN ('GBP', 'PHP'));
    END IF;
END $$;

-- 2. Create temporary pledges awaiting email verification.

CREATE TABLE IF NOT EXISTS public.pending_support_intents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    profile_id UUID NOT NULL
        REFERENCES public.profiles(id) ON DELETE CASCADE,

    supporter_email TEXT NOT NULL
        CHECK (length(trim(supporter_email)) > 0),

    amount NUMERIC(12, 2) NOT NULL
        CHECK (amount > 0),

    currency_code TEXT NOT NULL
        CHECK (currency_code IN ('GBP', 'PHP')),

    category TEXT NOT NULL
        CHECK (length(trim(category)) > 0),

    message TEXT,

    -- SHA-256 hash only. Never store the raw claim token.
    claim_token_hash TEXT NOT NULL UNIQUE,

    expires_at TIMESTAMPTZ NOT NULL
        DEFAULT (NOW() + INTERVAL '24 hours'),

    claimed_at TIMESTAMPTZ,

    claimed_by UUID
        REFERENCES auth.users(id) ON DELETE RESTRICT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT pending_support_claim_consistency
    CHECK (
        (claimed_at IS NULL AND claimed_by IS NULL)
        OR
        (claimed_at IS NOT NULL AND claimed_by IS NOT NULL)
    )
);

-- 3. Indexes.

CREATE INDEX IF NOT EXISTS idx_pending_support_profile
ON public.pending_support_intents(profile_id);

CREATE INDEX IF NOT EXISTS idx_pending_support_email
ON public.pending_support_intents(lower(supporter_email));

CREATE INDEX IF NOT EXISTS idx_pending_support_expiry
ON public.pending_support_intents(expires_at)
WHERE claimed_at IS NULL;

-- 4. Restrict access to the service-role backend.

ALTER TABLE public.pending_support_intents
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.pending_support_intents
FROM PUBLIC, anon, authenticated;

GRANT ALL ON public.pending_support_intents
TO service_role;

COMMENT ON TABLE public.pending_support_intents IS
'Temporary support pledges awaiting verified email ownership and single-use claim.';

COMMENT ON COLUMN public.pending_support_intents.claim_token_hash IS
'SHA-256 hash of a random single-use claim token. Raw tokens must never be stored.';

COMMIT;

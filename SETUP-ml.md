# Libi Atelier — സെറ്റപ്പ് ഗൈഡ്

എല്ലാം ഫ്രീ ആണ്. കാർഡ് വിവരങ്ങൾ ഒന്നും വേണ്ട.

## 1. ഫോണിൽ ഇൻസ്റ്റാൾ ചെയ്യാൻ
1. ലിബിയുടെ ഫോണിൽ Chrome-ൽ https://silvertechparts-code.github.io/libi-atelier/ തുറക്കുക
2. മുകളിൽ വലതുവശത്തെ ⋮ മെനു → **Add to Home screen** → **Install**
3. ഇനി ഹോം സ്ക്രീനിലെ "Libi" ഐക്കൺ തൊട്ടാൽ ആപ്പ് തുറക്കും. ഇന്റർനെറ്റ് ഇല്ലാതെയും പ്രവർത്തിക്കും.

## 2. AI ഡിസൈൻ (Google Gemini ഫ്രീ കീ)
1. https://aistudio.google.com/apikey തുറന്ന് Google അക്കൗണ്ട് കൊണ്ട് ലോഗിൻ ചെയ്യുക
2. **Create API key** അമർത്തുക, കീ കോപ്പി ചെയ്യുക (AIza… എന്ന് തുടങ്ങും)
3. ആപ്പിൽ ⚙ സെറ്റിങ്സ് → **ഫ്രീ AI കീ** → പേസ്റ്റ് → **സേവ്** → **കീ ടെസ്റ്റ്**
4. ഇനി സ്റ്റുഡിയോയിൽ സ്കെച്ച് വരച്ച് **AI ഡിസൈൻ ഉണ്ടാക്കുക** തൊടാം. "ഫോട്ടോ പോലെയുള്ള വേർഷൻ" ബട്ടൺ ഒരു ഫോട്ടോ സ്റ്റൈൽ ചിത്രവും ഉണ്ടാക്കും (ഇതിന് കീ വേണ്ട).

കീ ഈ ഫോണിൽ മാത്രമേ സൂക്ഷിക്കൂ. ആരുമായും ഷെയർ ചെയ്യരുത്.

## 3. ക്ലൗഡ് ബാക്കപ്പ് (Supabase ഫ്രീ)
ഫോൺ മാറിയാലും കേടായാലും കസ്റ്റമേഴ്സ്, അളവുകൾ, ഓർഡറുകൾ, ഫോട്ടോകൾ എല്ലാം തിരികെ കിട്ടും.

1. https://supabase.com തുറന്ന് **Start your project** → GitHub കൊണ്ട് സൈൻ ഇൻ
2. **New project** → പേര് `libi`, ഒരു പാസ്‌വേഡ് കൊടുക്കുക, Region: **Mumbai** → Create
3. ഇടതുവശത്തെ **SQL Editor** → താഴെയുള്ളത് മുഴുവൻ പേസ്റ്റ് ചെയ്ത് **Run**:

```sql
create table if not exists libi_items (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  store text not null,
  id text not null,
  data jsonb not null,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, store, id)
);
alter table libi_items enable row level security;
create policy "own rows only" on libi_items for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index if not exists libi_items_updated on libi_items (user_id, updated_at);
```

4. **Authentication → URL Configuration** → Site URL: `https://silvertechparts-code.github.io/libi-atelier/` → Save
5. **Project Settings → API** (അല്ലെങ്കിൽ **Connect**) → **Project URL**, **anon public** key എന്നിവ കോപ്പി ചെയ്യുക
6. ആപ്പിൽ ⚙ സെറ്റിങ്സ് → **ക്ലൗഡ് ബാക്കപ്പ്** → രണ്ടും പേസ്റ്റ് → **കണക്ട്**
7. ലിബിയുടെ ഇമെയിൽ കൊടുത്ത് **ലോഗിൻ ലിങ്ക് അയക്കുക** → ഫോണിൽ ഇമെയിൽ തുറന്ന് ലിങ്ക് തൊടുക
8. "ലോഗിൻ ചെയ്തത്…" എന്ന് കാണിച്ചാൽ ബാക്കപ്പ് ഓൺ. ഓരോ മാറ്റവും തനിയെ സിങ്ക് ആകും.

പുതിയ ഫോണിൽ: ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്ത്, ഇതേ URL, key, ഇമെയിൽ കൊണ്ട് ലോഗിൻ ചെയ്താൽ എല്ലാം തിരികെ വരും.
ഓരോരുത്തർക്കും അവരുടെ വിവരങ്ങൾ മാത്രമേ കാണാൻ പറ്റൂ (row level security).

## 4. WhatsApp
ഓർഡർ പേജിൽ നാല് ബട്ടണുകൾ: ഓർഡർ കിട്ടി, ഡെലിവറി ഓർമ്മ, റെഡിയായി, പണം ഓർമ്മ. തൊട്ടാൽ മെസ്സേജ് എഴുതിയ നിലയിൽ WhatsApp തുറക്കും, Send അമർത്തിയാൽ മതി.
ഹോം പേജിൽ "ഇന്ന് അയക്കേണ്ട WhatsApp" ലിസ്റ്റ് ഉണ്ട്. മെസ്സേജുകൾ സെറ്റിങ്സിൽ മാറ്റാം.

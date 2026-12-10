/* Accounts setup. Leave supabaseUrl empty to keep sign-in switched off.
   See ACCOUNTS-SETUP.md for how to fill these in. The anon key is safe to publish:
   the database rules in supabase/setup.sql decide what each signed-in user can read or write. */
window.CJ_CONFIG={
 supabaseUrl:'https://ickiolnohyhcwrovjfzi.supabase.co',
 supabaseAnonKey:'sb_publishable_dAAOG4YMjK7X5EPbKO8zxA_Uaz2_n4V', // public key, safe to publish
 providers:['github'] // add 'google', 'discord', 'facebook' as each one is switched on in Supabase
};

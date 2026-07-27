Setup rápido de Supabase

- Variables de entorno necesarias (ejemplo `.env.local`):

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

- Tabla sugerida `submissions` (SQL):

```
create table submissions (
  id uuid primary key default gen_random_uuid(),
  email text,
  payload jsonb,
  created_at timestamptz default now()
);
```

- Instalación de dependencia:

```
pnpm add @supabase/supabase-js
```

- Notas: `SUPABASE_SERVICE_ROLE_KEY` es sensible y debe usarse solo en código servidor (API routes). Si prefieres usar una clave de cliente pública, adecúa las políticas de RLS.

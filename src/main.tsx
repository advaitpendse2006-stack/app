import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

function SetupScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-slate-800 mb-4">AI Accountability System</h1>
        <h2 className="text-lg font-medium text-slate-700 mb-2">Setup Required</h2>
        <p className="text-slate-600 mb-6">
          Create a <code className="bg-slate-200 px-1 rounded">.env</code> file in the project root with your Supabase credentials. See <code className="bg-slate-200 px-1 rounded">SUPABASE_SETUP.md</code> for full instructions.
        </p>
        <div className="p-4 bg-slate-100 rounded-lg text-left text-sm font-mono text-slate-700">
          <p>VITE_SUPABASE_URL=your_project_url</p>
          <p>VITE_SUPABASE_ANON_KEY=your_anon_key</p>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Restart <code className="bg-slate-200 px-1 rounded">npm run dev</code> after creating the .env file.
        </p>
      </div>
    </div>
  )
}

if (!supabaseUrl || !supabaseAnonKey) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <SetupScreen />
    </StrictMode>,
  )
} else {
  const root = createRoot(document.getElementById('root')!)
  root.render(
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="animate-pulse text-slate-500">Loading...</div>
    </div>,
  )
  import('./App').then(({ default: App }) => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  }).catch((err) => {
    console.error('Failed to load app:', err)
    root.render(
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md text-center text-red-600">
          <h1 className="text-xl font-semibold mb-2">Failed to load app</h1>
          <p className="text-sm">{String(err?.message || err)}</p>
          <p className="mt-4 text-slate-600 text-sm">Check the browser console for details.</p>
        </div>
      </div>,
    )
  })
}

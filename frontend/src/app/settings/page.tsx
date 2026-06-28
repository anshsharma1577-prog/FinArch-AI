export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-[#051424] text-white p-10">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold mb-2">
          Settings
        </h1>

        <p className="text-slate-400 mb-10">
          Manage your account, security and preferences.
        </p>

        {/* PROFILE */}

        <div className="glass-card rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6">
            Profile
          </h2>

          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-full border-2 border-[#4edea3] flex items-center justify-center text-2xl">
              👤
            </div>

            <button className="glass-card px-4 py-2 rounded-lg">
              Change Avatar
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <input
              placeholder="First Name"
              className="bg-[#122131] border border-white/10 rounded-lg p-3"
            />

            <input
              placeholder="Last Name"
              className="bg-[#122131] border border-white/10 rounded-lg p-3"
            />
          </div>

          <input
            placeholder="Email Address"
            className="w-full bg-[#122131] border border-white/10 rounded-lg p-3 mb-6"
          />

          <div className="flex justify-end">
            <button className="primary-btn px-6 py-3 rounded-lg">
              Save Changes
            </button>
          </div>
        </div>

        {/* SECURITY */}

        <div className="glass-card rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6">
            Security
          </h2>

          <div className="space-y-4">

            <input
              type="password"
              placeholder="Current Password"
              className="w-full bg-[#122131] border border-white/10 rounded-lg p-3"
            />

            <input
              type="password"
              placeholder="New Password"
              className="w-full bg-[#122131] border border-white/10 rounded-lg p-3"
            />

            <div className="flex justify-end">
              <button className="glass-card px-5 py-2 rounded-lg">
                Update Password
              </button>
            </div>

          </div>

          <div className="mt-8 flex items-center justify-between">
            <div>
              <h3 className="font-semibold">
                Two-Factor Authentication
              </h3>

              <p className="text-slate-400 text-sm">
                Add an extra layer of security.
              </p>
            </div>

            <div className="w-14 h-8 bg-[#4edea3] rounded-full"></div>
          </div>
        </div>

        {/* APPEARANCE */}

        <div className="glass-card rounded-xl p-8">
          <h2 className="text-2xl font-semibold mb-6">
            Appearance
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <button className="glass-card p-6 rounded-lg">
              Light
            </button>

            <button className="border border-[#4edea3] p-6 rounded-lg text-[#4edea3]">
              Dark
            </button>

            <button className="glass-card p-6 rounded-lg">
              System
            </button>

          </div>
        </div>

      </div>

    </main>
  );
}
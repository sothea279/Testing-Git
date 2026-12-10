
function PageSection(){

    return (
        <>
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
  <div className="min-w-xl bg-white rounded-2xl shadow-xl p-8">
    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
    </div>

    <form className="space-y-5">
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Name
        </label>
        <input
          type="text"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="enter your name"
        />
      </div>
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          type="email"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="john@example.com"
        />
      </div>

      <div className="flex items-center gap-4 justify-between">
        <div className="min-h-25">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            className="w-64 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Minimum 8 characters"
          />

        </div>

        <div className="min-h-25">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            className="w-64 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Re-enter your password"
          />

        </div>
      </div>

      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Phone
        </label>
        <input
          type="text"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="enter phone number"
        />


      </div>

      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Travel Mode
        </label>
        <select
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="" disabled></option>
          <option value="0">airplane</option>
          <option value="1">cruise</option>
          <option value="2">train</option>
        </select>
      </div>

      <div className="flex items-center gap-4 justify-between">
        <div className="min-h-25">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Travel Date
          </label>
          <input
            type="date"
            className="w-64 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="min-h-25">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            expected reach date
          </label>
          <input
            type="date"
            className="w-64 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Travel Note
        </label>
        <textarea
    
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="write about your travel expection"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
      >
        Create Account
      </button>

      <div className="text-center pt-2">
        <p className="text-gray-600">
          Already have an account?
          <a
        
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Sign in
          </a>
        </p>
      </div>
    </form>
  </div>
</div>




        </>
    )

}export default PageSection
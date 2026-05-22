import { useEffect, useState } from "react"

export default function WebsiteBlockerUI() {
  const [websites, setWebsites] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [status, setStatus] = useState("Waiting for action...")
  const [loading, setLoading] = useState(false)

  const [searchSite, setSearchSite] = useState("")
  const [checkResult, setCheckResult] = useState("")

  const [blockedSites, setBlockedSites] = useState([])

  const API = "http://127.0.0.1:5000"

  const parseWebsites = () => {
    return websites
      .split(",")
      .map((site) => site.trim())
      .filter((site) => site !== "")
  }

  const request = async (url, body) => {
    setLoading(true)

    try {
      const response = await fetch(`${API}${url}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      setStatus(data.message)

      fetchBlockedSites()

      return data
    } catch (error) {
      setStatus("Backend connection failed")
    } finally {
      setLoading(false)
    }
  }

  const blockWebsites = async () => {
    const sites = parseWebsites()

    if (!sites.length) {
      setStatus("Enter at least one website")
      return
    }

    await request("/block", {
      websites: sites,
      start_time: startTime,
      end_time: endTime,
    })
  }

  const unblockWebsites = async () => {
    const sites = parseWebsites()

    if (!sites.length) {
      setStatus("Enter at least one website")
      return
    }

    await request("/unblock", {
      websites: sites,
    })
  }

  const checkWebsite = async () => {
    if (!searchSite.trim()) {
      setCheckResult("Enter a website")
      return
    }

    try {
      const response = await fetch(`${API}/check`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          website: searchSite,
        }),
      })

      const data = await response.json()

      setCheckResult(data.message)
    } catch (error) {
      setCheckResult("Failed to connect to backend")
    }
  }

  const fetchBlockedSites = async () => {
    try {
      const response = await fetch(`${API}/blocked-sites`)

      const data = await response.json()

      setBlockedSites(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchBlockedSites()
  }, [])

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold">
            Website Blocker Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            React + Flask Website Blocking System
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left Panel */}
          <div className="bg-gray-900 rounded-3xl p-6 shadow-xl">

            <h2 className="text-2xl font-semibold mb-5">
              Block Websites
            </h2>

            <textarea
              placeholder="facebook.com, youtube.com"
              value={websites}
              onChange={(e) => setWebsites(e.target.value)}
              className="
                w-full h-40 bg-gray-800 border border-gray-700
                rounded-2xl p-4 outline-none
                focus:ring-2 focus:ring-blue-500
              "
            />

            {/* Time Inputs */}
            <div className="grid grid-cols-2 gap-4 mt-5">

              <div>
                <label className="text-sm text-gray-400">
                  Start Time
                </label>

                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="
                    w-full mt-2 bg-gray-800 border border-gray-700
                    rounded-2xl p-3 outline-none
                  "
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">
                  End Time
                </label>

                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="
                    w-full mt-2 bg-gray-800 border border-gray-700
                    rounded-2xl p-3 outline-none
                  "
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">

              <button
                onClick={blockWebsites}
                disabled={loading}
                className="
                  flex-1 bg-blue-600 hover:bg-blue-700
                  rounded-2xl py-3 font-semibold
                  transition-all
                "
              >
                {loading ? "Processing..." : "Block"}
              </button>

              <button
                onClick={unblockWebsites}
                disabled={loading}
                className="
                  flex-1 bg-red-600 hover:bg-red-700
                  rounded-2xl py-3 font-semibold
                  transition-all
                "
              >
                Unblock
              </button>
            </div>
          </div>

          {/* Middle Panel */}
          <div className="bg-gray-900 rounded-3xl p-6 shadow-xl">

            <h2 className="text-2xl font-semibold mb-5">
              Check Website
            </h2>

            <div className="flex gap-3">

              <input
                type="text"
                placeholder="Enter website"
                value={searchSite}
                onChange={(e) => setSearchSite(e.target.value)}
                className="
                  flex-1 bg-gray-800 border border-gray-700
                  rounded-2xl p-3 outline-none
                "
              />

              <button
                onClick={checkWebsite}
                className="
                  bg-green-600 hover:bg-green-700
                  px-5 rounded-2xl font-semibold
                "
              >
                Check
              </button>
            </div>

            {/* Result */}
            <div className="
              mt-6 bg-gray-800 rounded-2xl p-4
              border border-gray-700
            ">
              {checkResult || "No result yet"}
            </div>

            {/* Status */}
            <div className="mt-6">

              <h3 className="text-lg font-semibold mb-3">
                System Status
              </h3>

              <div className="
                bg-gray-800 rounded-2xl p-4
                border border-gray-700 h-32 overflow-auto
              ">
                {status}
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="bg-gray-900 rounded-3xl p-6 shadow-xl">

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-semibold">
                Blocked Websites
              </h2>

              <button
                onClick={fetchBlockedSites}
                className="
                  bg-gray-700 hover:bg-gray-600
                  px-4 py-2 rounded-xl text-sm
                "
              >
                Refresh
              </button>
            </div>

            <div className="
              space-y-3 max-h-[500px]
              overflow-auto
            ">

              {blockedSites.length === 0 ? (
                <div className="
                  text-gray-400 text-center
                  py-10
                ">
                  No blocked websites
                </div>
              ) : (
                blockedSites.map((site, index) => (
                  <div
                    key={index}
                    className="
                      bg-gray-800 border border-gray-700
                      rounded-2xl p-4
                      flex items-center justify-between
                    "
                  >
                    <span>{site}</span>

                    <button
                      onClick={() => {
                        setWebsites(site)
                        unblockWebsites()
                      }}
                      className="
                        bg-red-600 hover:bg-red-700
                        px-3 py-1 rounded-xl text-sm
                      "
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="
          text-center text-gray-500
          mt-10 text-sm
        ">
          Website Blocker • React + Flask
        </div>
      </div>
    </div>
  )
}
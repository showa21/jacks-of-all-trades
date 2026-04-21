import React, { useEffect, useMemo, useState } from "react";

/*
  Project: Jacks of All Trades
  Developer: showa21
*/

const USERS_KEY = "joat_users";
const SESSION_KEY = "joat_session";
const BOOKINGS_KEY = "joat_bookings";

const defaultWorkers = [
  {
    id: 1,
    name: "Andre Watson",
    trade: "Plumber",
    location: "Kingston",
    price: "J$8,000",
    priceValue: 8000,
    jobs: 54,
    rating: 4.9,
    bio: "Reliable plumber with experience in pipe leaks, water tank installation, bathroom repairs, and general maintenance.",
    services: ["Pipe leak repair", "Water tank installation", "Bathroom repairs"],
    phone: "876-555-0101",
    email: "andre@joat.com",
  },
  {
    id: 2,
    name: "Shanice Brown",
    trade: "Electrician",
    location: "Spanish Town",
    price: "J$10,500",
    priceValue: 10500,
    jobs: 38,
    rating: 4.8,
    bio: "Certified electrician handling wiring, breaker checks, lighting installation, and home electrical troubleshooting.",
    services: ["Breaker checks", "Wiring", "Lighting installation"],
    phone: "876-555-0102",
    email: "shanice@joat.com",
  },
  {
    id: 3,
    name: "Ricardo Lewis",
    trade: "AC Technician",
    location: "Portmore",
    price: "J$12,000",
    priceValue: 12000,
    jobs: 61,
    rating: 5.0,
    bio: "Experienced AC technician for servicing, cleaning, gas checks, and troubleshooting residential units.",
    services: ["AC cleaning", "Gas check", "AC servicing"],
    phone: "876-555-0103",
    email: "ricardo@joat.com",
  },
];

function formatMoney(value) {
  return new Intl.NumberFormat("en-JM", {
    style: "currency",
    currency: "JMD",
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-zinc-900 p-6 shadow-2xl">
        <div className="mb-4 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg border border-zinc-700 px-3 py-1 text-sm"
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function WorkerDashboard({ user, bookings, onUpdateStatus }) {
  const workerJobs = bookings.filter((booking) => booking.workerEmail === user.email);

  const earnings = workerJobs
    .filter((job) => job.status === "Completed")
    .reduce((sum, job) => sum + (job.priceValue || 0), 0);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-zinc-900 p-5">
          <p className="text-sm text-zinc-400">Total Jobs</p>
          <h3 className="mt-2 text-3xl font-bold">{workerJobs.length}</h3>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-5">
          <p className="text-sm text-zinc-400">Pending Jobs</p>
          <h3 className="mt-2 text-3xl font-bold">
            {workerJobs.filter((job) => job.status === "Pending").length}
          </h3>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-5">
          <p className="text-sm text-zinc-400">Completed Earnings</p>
          <h3 className="mt-2 text-3xl font-bold text-yellow-400">
            {formatMoney(earnings)}
          </h3>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-2xl font-bold">My Jobs</h2>

        {workerJobs.length === 0 ? (
          <div className="rounded-2xl bg-zinc-900 p-5 text-zinc-400">
            No jobs assigned yet.
          </div>
        ) : (
          <div className="grid gap-4">
            {workerJobs.map((job) => (
              <div key={job.id} className="rounded-2xl bg-zinc-900 p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-xl font-semibold">{job.userName}</p>
                    <p className="text-sm text-zinc-400">{job.trade}</p>
                    <div className="mt-3 space-y-1 text-sm text-zinc-300">
                      <p>Service: {job.service}</p>
                      <p>Date: {job.date}</p>
                      <p>Location: {job.location}</p>
                      <p>Quoted Price: {job.price}</p>
                      {job.details ? <p>Details: {job.details}</p> : null}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="rounded-full bg-yellow-400 px-3 py-1 text-center text-sm text-black">
                      {job.status}
                    </span>

                    {job.status === "Pending" && (
                      <>
                        <button
                          onClick={() => onUpdateStatus(job.id, "Accepted")}
                          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => onUpdateStatus(job.id, "Rejected")}
                          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {job.status === "Accepted" && (
                      <button
                        onClick={() => onUpdateStatus(job.id, "In Progress")}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold"
                      >
                        Mark In Progress
                      </button>
                    )}

                    {job.status === "In Progress" && (
                      <button
                        onClick={() => onUpdateStatus(job.id, "Completed")}
                        className="rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-black"
                      >
                        Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("login");
  const [workers, setWorkers] = useState(defaultWorkers);
  const [bookings, setBookings] = useState([]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("customer");
  const [message, setMessage] = useState("");

  const [workerForm, setWorkerForm] = useState({
    trade: "",
    location: "",
    price: "",
    services: "",
    phone: "",
    bio: "",
  });

  const [selectedWorker, setSelectedWorker] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [tradeFilter, setTradeFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  const [bookingForm, setBookingForm] = useState({
    date: "",
    service: "",
    details: "",
    location: "",
  });
  const [bookingMessage, setBookingMessage] = useState("");

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY);
    if (session) {
      try {
        const parsed = JSON.parse(session);
        setUser(parsed);
      } catch {
        localStorage.removeItem(SESSION_KEY);
      }
    }

    setBookings(getBookings());

    const storedUsers = getUsers();
    const workerUsers = storedUsers
      .filter((u) => u.role === "worker")
      .map((u, index) => ({
        id: 100 + index,
        name: u.name,
        trade: u.trade || "Worker",
        location: u.location || "Jamaica",
        price: u.price || "J$0",
        priceValue: u.priceValue || 0,
        jobs: 0,
        rating: 5.0,
        bio: u.bio || "New skilled worker on the platform.",
        services: u.services || ["General Service"],
        phone: u.phone || "N/A",
        email: u.email,
      }));

    const mergedWorkers = [...defaultWorkers];
    workerUsers.forEach((workerUser) => {
      if (!mergedWorkers.find((w) => w.email === workerUser.email)) {
        mergedWorkers.push(workerUser);
      }
    });

    setWorkers(mergedWorkers);
  }, []);

  const trades = useMemo(() => {
    return ["All", ...new Set(workers.map((worker) => worker.trade))];
  }, [workers]);

  const locations = useMemo(() => {
    return ["All", ...new Set(workers.map((worker) => worker.location))];
  }, [workers]);

  const filteredWorkers = useMemo(() => {
    return workers.filter((worker) => {
      const matchesSearch =
        worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        worker.trade.toLowerCase().includes(searchTerm.toLowerCase()) ||
        worker.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        worker.services.some((service) =>
          service.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesTrade = tradeFilter === "All" || worker.trade === tradeFilter;
      const matchesLocation =
        locationFilter === "All" || worker.location === locationFilter;

      return matchesSearch && matchesTrade && matchesLocation;
    });
  }, [workers, searchTerm, tradeFilter, locationFilter]);

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    const users = getUsers();

    if (mode === "signup") {
      if (!name) {
        setMessage("Please enter your name.");
        return;
      }

      const existing = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );

      if (existing) {
        setMessage("That email is already registered.");
        return;
      }

      if (role === "worker") {
        if (
          !workerForm.trade ||
          !workerForm.location ||
          !workerForm.price ||
          !workerForm.services ||
          !workerForm.phone ||
          !workerForm.bio
        ) {
          setMessage("Please complete all worker onboarding fields.");
          return;
        }
      }

      const newUser = {
        name,
        email,
        password,
        role,
        trade: role === "worker" ? workerForm.trade : "",
        location: role === "worker" ? workerForm.location : "",
        price: role === "worker" ? `J$${workerForm.price}` : "",
        priceValue: role === "worker" ? Number(workerForm.price) : 0,
        services:
          role === "worker"
            ? workerForm.services.split(",").map((s) => s.trim()).filter(Boolean)
            : [],
        bio: role === "worker" ? workerForm.bio : "",
        phone: role === "worker" ? workerForm.phone : "",
      };

      const updatedUsers = [...users, newUser];
      saveUsers(updatedUsers);
      localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
      setUser(newUser);

      if (newUser.role === "worker") {
        setWorkers((prev) => [
          ...prev,
          {
            id: Date.now(),
            name: newUser.name,
            trade: newUser.trade,
            location: newUser.location,
            price: newUser.price,
            priceValue: newUser.priceValue,
            jobs: 0,
            rating: 5.0,
            bio: newUser.bio,
            services: newUser.services,
            phone: newUser.phone,
            email: newUser.email,
          },
        ]);
      }

      setMessage("");
      setName("");
      setEmail("");
      setPassword("");
      setRole("customer");
      setWorkerForm({
        trade: "",
        location: "",
        price: "",
        services: "",
        phone: "",
        bio: "",
      });
      return;
    }

    const matchedUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password
    );

    if (!matchedUser) {
      setMessage("Invalid email or password.");
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(matchedUser));
    setUser(matchedUser);
    setEmail("");
    setPassword("");
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  function openProfile(worker) {
    setSelectedWorker(worker);
    setShowProfile(true);
  }

  function openBooking(worker) {
    if (!user) {
      setMessage("Please login or sign up first to make a booking.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (user.role === "worker") {
      setMessage("Workers cannot create bookings. Log in as a customer.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSelectedWorker(worker);
    setBookingForm({
      date: "",
      service: worker.services[0] || "",
      details: "",
      location: "",
    });
    setBookingMessage("");
    setShowBooking(true);
  }

  function submitBooking(e) {
    e.preventDefault();

    if (!bookingForm.date || !bookingForm.service || !bookingForm.location) {
      setBookingMessage("Please complete date, service, and location.");
      return;
    }

    const newBooking = {
      id: Date.now(),
      userEmail: user.email,
      userName: user.name,
      workerId: selectedWorker.id,
      workerName: selectedWorker.name,
      workerEmail: selectedWorker.email,
      trade: selectedWorker.trade,
      date: bookingForm.date,
      service: bookingForm.service,
      details: bookingForm.details,
      location: bookingForm.location,
      status: "Pending",
      price: selectedWorker.price,
      priceValue: selectedWorker.priceValue || 0,
    };

    const updatedBookings = [newBooking, ...getBookings()];
    saveBookings(updatedBookings);
    setBookings(updatedBookings);
    setBookingMessage("Booking request sent successfully.");

    setTimeout(() => {
      setShowBooking(false);
    }, 1200);
  }

  function updateBookingStatus(bookingId, newStatus) {
    const updated = bookings.map((booking) =>
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    );
    setBookings(updated);
    saveBookings(updated);
  }

  const myBookings = user
    ? bookings.filter((booking) => booking.userEmail === user.email)
    : [];

  return (
    <div className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-5xl font-bold">
          JACKS OF ALL <span className="text-yellow-400">TRADES</span>
        </h1>

        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-zinc-300">
              Welcome, {user.name} ({user.role})
            </span>
            <button onClick={logout} className="rounded-lg border px-4 py-2">
              Logout
            </button>
          </div>
        ) : null}
      </div>

      {!user && (
        <div className="mb-8 max-w-md rounded-2xl bg-zinc-900 p-6">
          <div className="mb-4 flex gap-4">
            <button
              onClick={() => {
                setMode("login");
                setMessage("");
              }}
              className={mode === "login" ? "font-semibold text-yellow-400" : ""}
            >
              Login
            </button>
            <button
              onClick={() => {
                setMode("signup");
                setMessage("");
              }}
              className={mode === "signup" ? "font-semibold text-yellow-400" : ""}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === "signup" && (
              <>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="rounded border border-gray-700 bg-black p-3"
                />

                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="rounded border border-gray-700 bg-black p-3"
                >
                  <option value="customer">Customer</option>
                  <option value="worker">Worker</option>
                </select>

                {role === "worker" && (
                  <>
                    <input
                      placeholder="Trade (e.g. Plumber)"
                      value={workerForm.trade}
                      onChange={(e) =>
                        setWorkerForm({ ...workerForm, trade: e.target.value })
                      }
                      className="rounded border border-gray-700 bg-black p-3"
                    />

                    <input
                      placeholder="Parish (e.g. Kingston)"
                      value={workerForm.location}
                      onChange={(e) =>
                        setWorkerForm({ ...workerForm, location: e.target.value })
                      }
                      className="rounded border border-gray-700 bg-black p-3"
                    />

                    <input
                      placeholder="Starting Price (number only)"
                      value={workerForm.price}
                      onChange={(e) =>
                        setWorkerForm({ ...workerForm, price: e.target.value })
                      }
                      className="rounded border border-gray-700 bg-black p-3"
                    />

                    <input
                      placeholder="Phone Number"
                      value={workerForm.phone}
                      onChange={(e) =>
                        setWorkerForm({ ...workerForm, phone: e.target.value })
                      }
                      className="rounded border border-gray-700 bg-black p-3"
                    />

                    <input
                      placeholder="Services (comma separated)"
                      value={workerForm.services}
                      onChange={(e) =>
                        setWorkerForm({ ...workerForm, services: e.target.value })
                      }
                      className="rounded border border-gray-700 bg-black p-3"
                    />

                    <textarea
                      placeholder="Short bio"
                      value={workerForm.bio}
                      onChange={(e) =>
                        setWorkerForm({ ...workerForm, bio: e.target.value })
                      }
                      className="rounded border border-gray-700 bg-black p-3"
                      rows="4"
                    />
                  </>
                )}
              </>
            )}

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="rounded border border-gray-700 bg-black p-3"
            />

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              type="password"
              className="rounded border border-gray-700 bg-black p-3"
            />

            {message ? <p className="text-sm text-red-400">{message}</p> : null}

            <button className="rounded bg-yellow-400 py-3 font-semibold text-black">
              {mode === "login" ? "Login" : "Create Account"}
            </button>
          </form>
        </div>
      )}

      {(!user || user.role === "customer") && (
        <>
          <div className="mb-8 rounded-2xl bg-zinc-900 p-5">
            <div className="mb-4">
              <h2 className="text-2xl font-bold">Find workers fast</h2>
              <p className="text-sm text-zinc-400">
                Search by name, trade, service, or location
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <input
                type="text"
                placeholder="Search workers or services"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="rounded-lg border border-zinc-700 bg-black p-3"
              />

              <select
                value={tradeFilter}
                onChange={(e) => setTradeFilter(e.target.value)}
                className="rounded-lg border border-zinc-700 bg-black p-3"
              >
                {trades.map((trade) => (
                  <option key={trade} value={trade}>
                    {trade}
                  </option>
                ))}
              </select>

              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="rounded-lg border border-zinc-700 bg-black p-3"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredWorkers.length === 0 ? (
            <div className="rounded-2xl bg-zinc-900 p-6 text-zinc-400">
              No workers match your search or filters.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredWorkers.map((worker) => (
                <div key={worker.id} className="rounded-2xl bg-zinc-900 p-6">
                  <div className="flex justify-between">
                    <h3 className="text-xl">{worker.name}</h3>
                    <span className="rounded-full bg-yellow-400 px-3 text-black">
                      ⭐ {worker.rating}
                    </span>
                  </div>

                  <p className="text-gray-400">{worker.trade}</p>

                  <div className="mt-3 text-sm text-gray-400">
                    📍 {worker.location} <br />
                    💰 {worker.price} <br />
                    🧰 {worker.jobs} jobs completed
                  </div>

                  <div className="mt-4 flex gap-4">
                    <button
                      onClick={() => openProfile(worker)}
                      className="rounded-lg bg-yellow-400 px-4 py-2 text-black"
                    >
                      View Profile
                    </button>

                    <button
                      onClick={() => openBooking(worker)}
                      className="rounded-lg border px-4 py-2"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {user && user.role === "customer" && (
            <div className="mt-10">
              <h2 className="mb-4 text-2xl font-bold">My Bookings</h2>

              {myBookings.length === 0 ? (
                <div className="rounded-2xl bg-zinc-900 p-4 text-zinc-400">
                  No bookings yet.
                </div>
              ) : (
                <div className="grid gap-4">
                  {myBookings.map((booking) => (
                    <div key={booking.id} className="rounded-2xl bg-zinc-900 p-4">
                      <div className="flex flex-col gap-2 md:flex-row md:justify-between">
                        <div>
                          <p className="font-semibold">{booking.workerName}</p>
                          <p className="text-sm text-zinc-400">{booking.trade}</p>
                          <p className="mt-2 text-sm">Service: {booking.service}</p>
                          <p className="text-sm">Date: {booking.date}</p>
                          <p className="text-sm">Location: {booking.location}</p>
                          <p className="text-sm">Quoted Price: {booking.price}</p>
                          {booking.details ? (
                            <p className="text-sm">Details: {booking.details}</p>
                          ) : null}
                        </div>
                        <div>
                          <span className="rounded-full bg-yellow-400 px-3 py-1 text-sm text-black">
                            {booking.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {user && user.role === "worker" && (
        <WorkerDashboard
          user={user}
          bookings={bookings}
          onUpdateStatus={updateBookingStatus}
        />
      )}

      {showProfile && selectedWorker && (
        <Modal
          onClose={() => {
            setShowProfile(false);
            setSelectedWorker(null);
          }}
        >
          <h2 className="mb-2 text-3xl font-bold">{selectedWorker.name}</h2>
          <p className="mb-4 text-zinc-400">{selectedWorker.trade}</p>

          <div className="space-y-2 text-zinc-300">
            <p>📍 {selectedWorker.location}</p>
            <p>💰 Starting at {selectedWorker.price}</p>
            <p>⭐ Rating: {selectedWorker.rating}</p>
            <p>🧰 {selectedWorker.jobs} jobs completed</p>
            <p>📞 {selectedWorker.phone}</p>
          </div>

          <div className="mt-6">
            <h3 className="mb-2 text-xl font-semibold">About</h3>
            <p className="text-zinc-300">{selectedWorker.bio}</p>
          </div>

          <div className="mt-6">
            <h3 className="mb-2 text-xl font-semibold">Services</h3>
            <div className="flex flex-wrap gap-2">
              {selectedWorker.services.map((service, index) => (
                <span
                  key={index}
                  className="rounded-full bg-yellow-400 px-3 py-1 text-sm text-black"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {showBooking && selectedWorker && (
        <Modal
          onClose={() => {
            setShowBooking(false);
            setSelectedWorker(null);
          }}
        >
          <h2 className="mb-4 text-3xl font-bold">
            Book {selectedWorker.name}
          </h2>

          <form onSubmit={submitBooking} className="flex flex-col gap-4">
            <input
              type="date"
              value={bookingForm.date}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, date: e.target.value })
              }
              className="rounded border border-gray-700 bg-black p-3"
            />

            <select
              value={bookingForm.service}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, service: e.target.value })
              }
              className="rounded border border-gray-700 bg-black p-3"
            >
              {selectedWorker.services.map((service, index) => (
                <option key={index} value={service}>
                  {service}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Job location"
              value={bookingForm.location}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, location: e.target.value })
              }
              className="rounded border border-gray-700 bg-black p-3"
            />

            <textarea
              placeholder="Extra details about the job"
              value={bookingForm.details}
              onChange={(e) =>
                setBookingForm({ ...bookingForm, details: e.target.value })
              }
              className="rounded border border-gray-700 bg-black p-3"
              rows="4"
            />

            {bookingMessage ? (
              <p className="text-sm text-emerald-400">{bookingMessage}</p>
            ) : null}

            <button className="rounded bg-yellow-400 py-3 font-semibold text-black">
              Send Booking Request
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
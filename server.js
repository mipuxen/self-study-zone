console.log("Self Study Zone: Bruce Luxury Rent Car server starting");
const express = require("express");
const http = require("http");
const { fleet, extras } = require("./data/fleet");
const app = express();

let bookings = [];
let nextBookingId = 1;

function maskName(fullName) {
  const parts = fullName.split(" ");                // "Shukhratbek Khoshimov" -> ["Shukhratbek", "Khoshimov"]
  const first = parts[0].slice(0, 2) + "***";      // "Sh***"
  const last = parts.length > 1 ? " " + parts[parts.length - 1][0] + "." : ""; // " K."
  return first + last;                              // "Sh*** K."
}

function maskPhone(phone) {
  return phone.slice(-4).padStart(phone.length, "*"); // "010-1234-8698" -> "*********8698"
}

const messages = {
  booked: { text: "Ariza qabul qilindi! Tez orada siz bilan bog`lanamiz.", ok: true },
  deleted: { text: "Buyurtma o`chirildi.", ok: true },
  reset: { text: "Hamma buyurtmalar o`chirildi.", ok: true },
  invalid: { text: "Ma`lumotlarni to`liq va to`g`ri kiriting.", ok: false },
};

// 1: Entry code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2: Session code

// 3: Views code (BSSR)
app.set("views", "views");
app.set("view engine", "ejs");

// 4: Routing code
function renderHome(req, res, isAdmin) {
  const msg = messages[req.query.msg];
  const revenue = bookings.reduce((sum, b) => sum + b.total, 0);

  const shownBookings = isAdmin
    ? bookings
    : bookings.map((b) => ({ ...b, fullName: maskName(b.fullName), phone: maskPhone(b.phone) }));

  res.render("home", {
    isAdmin: isAdmin,
    fleet: fleet,
    extras: extras,
    bookings: shownBookings,
    revenue: revenue,
    selectedCar: req.query.car || "",
    message: msg ? msg.text : "",
    messageOk: msg ? msg.ok : true,
  });
}

app.get("/", (req, res) => renderHome(req, res, false));
app.get("/admin", (req, res) => renderHome(req, res, true));

app.post("/book", (req, res) => {
  console.log(req.body);
  const car = fleet.find((c) => c.id === req.body.car);
  const days = Number(req.body.days);
  const fullName = (req.body.fullName || "").trim();
  const phone = (req.body.phone || "").trim();

  if (!car || !fullName || !phone || !req.body.pickupDate || !(days >= 1 && days <= 30)) {
    return res.redirect("/?msg=invalid#book");
  }

  const driver = req.body.driver === "on";
  const insurance = req.body.insurance === "on";
  const perDay = car.price + (driver ? extras.driver : 0) + (insurance ? extras.insurance : 0);

  bookings.push({
    id: nextBookingId++,
    fullName: fullName,
    phone: phone,
    carName: car.brand + " " + car.model,
    pickupDate: req.body.pickupDate,
    days: days,
    driver: driver,
    insurance: insurance,
    total: perDay * days,
  });
  res.redirect("/?msg=booked#bookings");
});

app.post("/delete", (req, res) => {
  const id = Number(req.body.id);
  bookings = bookings.filter((b) => b.id !== id);
  res.redirect("/?msg=deleted#bookings");
});

app.post("/reset", (req, res) => {
  bookings = [];
  res.redirect("/?msg=reset#bookings");
});

const server = http.createServer(app);
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

app.post("/delete", (req, res) => {
  const id = Number(req.body.id);
  bookings = bookings.filter((b) => b.id !== id);
  res.redirect("/admin?msg=deleted#bookings");    // changed: "/" -> "/admin"
});

app.post("/reset", (req, res) => {
  bookings = [];
  res.redirect("/admin?msg=reset#bookings");      // changed: "/" -> "/admin"
});
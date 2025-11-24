import express from "express";
import cors from "cors";
import { departments, doctors, appointments, meetingInfo } from "./data.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Raynott Hospital API is running" });
});

app.get("/api/departments", (req, res) => {
  res.json(departments);
});

app.get("/api/doctors", (req, res) => {
  res.json(doctors);
});

app.get("/api/meeting", (req, res) => {
  res.json(meetingInfo);
});

app.post("/api/appointments", (req, res) => {
  const { name, email, phone, departmentId, doctorId, date, time, message } =
    req.body;

  if (!name || !phone || !departmentId || !date || !time) {
    return res.status(400).json({
      error: "Name, phone, department, date and time are required."
    });
  }

  const id = appointments.length + 1;
  const newAppointment = {
    id,
    name,
    email,
    phone,
    departmentId,
    doctorId,
    date,
    time,
    message,
    createdAt: new Date().toISOString()
  };

  appointments.push(newAppointment);
  res.status(201).json({ message: "Appointment booked successfully", newAppointment });
});

app.get("/api/appointments", (req, res) => {
  res.json(appointments);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

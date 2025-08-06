const timeZones = [
  { label: "India Standard Time (IST)", zone: "Asia/Kolkata" },
  { label: "Pacific Time (PST)", zone: "America/Los_Angeles" },
  { label: "Eastern Time (EST)", zone: "America/New_York" },
  { label: "Central European Time (CET)", zone: "Europe/Paris" },
  { label: "Greenwich Mean Time (GMT)", zone: "Etc/GMT" },
  { label: "Japan Standard Time (JST)", zone: "Asia/Tokyo" },
  { label: "Australian Eastern Time (AEST)", zone: "Australia/Sydney" },
  { label: "New Zealand Time (NZST)", zone: "Pacific/Auckland" },
  { label: "South Africa Time (SAST)", zone: "Africa/Johannesburg" },
  { label: "Brazil Time (BRT)", zone: "America/Sao_Paulo" },
  { label: "Alaska Time (AKST)", zone: "America/Anchorage" },
  { label: "Hawaii Time (HST)", zone: "Pacific/Honolulu" },
  { label: "China Standard Time (CST)", zone: "Asia/Shanghai" },
  { label: "Argentina Time (ART)", zone: "America/Argentina/Buenos_Aires" },
  { label: "Singapore Time", zone: "Asia/Singapore" },
  { label: "Berlin Time", zone: "Europe/Berlin" },
  { label: "London Time", zone: "Europe/London" },
  { label: "Dubai Time", zone: "Asia/Dubai" },
  { label: "Bangkok Time", zone: "Asia/Bangkok" },
  { label: "Moscow Time", zone: "Europe/Moscow" },
  { label: "Toronto Time", zone: "America/Toronto" },
  { label: "Chicago Time", zone: "America/Chicago" },
  { label: "Jakarta Time", zone: "Asia/Jakarta" },
  { label: "Honolulu Time", zone: "Pacific/Honolulu" }
];

const baseSelect = document.getElementById("baseTimeZone");
const targetSelect = document.getElementById("targetTimeZone");

// Populate dropdowns
timeZones.forEach(tz => {
  const option1 = document.createElement("option");
  option1.value = tz.zone;
  option1.textContent = tz.label;
  baseSelect.appendChild(option1);

  const option2 = document.createElement("option");
  option2.value = tz.zone;
  option2.textContent = tz.label;
  targetSelect.appendChild(option2);
});

// Set default base as IST
baseSelect.value = "Asia/Kolkata";

function convertTime() {
  const baseZone = baseSelect.value;
  const targetZone = targetSelect.value;
  const inputTime = document.getElementById("inputTime").value;

  if (!inputTime) {
    alert("Please enter a time.");
    return;
  }

  const [hour, minute] = inputTime.split(":").map(Number);

  const dt = luxon.DateTime.now()
    .set({ hour, minute, second: 0, millisecond: 0 })
    .setZone(baseZone);

  const converted = dt.setZone(targetZone);

  document.getElementById("result").innerHTML =
    `<strong>Converted Time:</strong> ${converted.toFormat('hh:mm a')} (${converted.zoneName})`;
}

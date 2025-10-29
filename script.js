// Function to update UI based on API data
export function updateParkingData(apiData) {
    const total = Object.keys(apiData).length;
    const occupied = Object.values(apiData).filter(v => v === 1).length;
    const free = total - occupied;
    const rate = ((occupied / total) * 100).toFixed(1);

    document.querySelector("#totalSlots h2").textContent = total;
    document.querySelector("#availableSlots h2").textContent = free;
    document.querySelector("#occupiedSlots h2").textContent = occupied;
    document.querySelector("#occupancyRate h2").textContent = `${rate}%`;

    const slotsContainer = document.getElementById("slots");
    slotsContainer.innerHTML = "";

    Object.entries(apiData).forEach(([slot, status]) => {
      const div = document.createElement("div");
      div.className = "slot " + (status === 1 ? "occupied" : "free");
      div.innerHTML = `<div>${slot}</div><small>${status === 1 ? "OCCUPIED" : "FREE"}</small>`;
      slotsContainer.appendChild(div);
    });
  }
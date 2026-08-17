// ভাড়া কেলকুলেটৰ ফ্ৰাংচন
function calculateFare() {
    const carSelect = document.getElementById('carSelect');
    const selectedOption = carSelect.options[carSelect.selectedIndex];
    
    // গাড়ীৰ ডাটা লোড কৰা
    const ratePerKm = parseFloat(selectedOption.getAttribute('data-rate'));
    const minCharge = parseFloat(selectedOption.getAttribute('data-min'));
    const maxSeats = parseInt(selectedOption.getAttribute('data-seats'));
    
    const tripType = document.getElementById('tripType').value;
    const units = parseFloat(document.getElementById('tripUnits').value) || 0;
    const inputLabel = document.getElementById('inputLabel');
    
    let total = 0;
    let breakdown = "";

    if (tripType === 'local') {
        inputLabel.innerText = "আনুমানিক কিঃমিঃ (Estimated KM)";
        // KM ৰ হিচাপত
        total = units * ratePerKm;
        if (total < minCharge) {
            total = minCharge; // নূন্যতম চাৰ্জ
            breakdown = `(নূন্যতম চাৰ্জ ₹${minCharge} ধৰা হৈছে)`;
        } else {
            breakdown = `(${units} km × ₹${ratePerKm}/km)`;
        }
    } else {
        inputLabel.innerText = "দিনৰ সংখ্যা (Total Days)";
        // দিনৰ হিচাপত (যেনে: ১ দিনৰ নূন্যতম খৰচ)
        const dailyRate = minCharge + 500; // দিনৰ ড্ৰাইভাৰ এলাউঞ্চ ধৰি
        total = units * dailyRate;
        breakdown = `(${units} দিন × ₹${dailyRate}/দিন + ড্ৰাইভাৰ খৰচ)`;
    }

    // স্ক্ৰীনত লাইভ প্ৰাইচ দেখুওৱা
    document.getElementById('totalFare').innerText = `₹ ${total.toLocaleString('en-IN')}`;
    document.getElementById('fareBreakdown').innerText = breakdown;
}

// ফৰ্ম চাবমিট কৰিলে WhatsApp লৈ সকলো তথ্য প্ৰেৰণ
document.getElementById('advancedBookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const car = document.getElementById('carSelect').value;
    const tripType = document.getElementById('tripType').value;
    const units = document.getElementById('tripUnits').value;
    const passengers = document.getElementById('passengers').value;
    const pickup = document.getElementById('pickup').value;
    const drop = document.getElementById('drop').value;
    const date = document.getElementById('travelDate').value;
    const fare = document.getElementById('totalFare').innerText;

    const message = `নমস্কাৰ! মই গাড়ী বুক কৰিব বিচাৰোঁ:%0A%0A` +
                    `🚘 *গাড়ী:* ${car}%0A` +
                    `👥 *যাত্ৰী:* ${passengers} জন%0A` +
                    `📍 *পিক-আপ:* ${pickup}%0A` +
                    `🏁 *ড্ৰপ:* ${drop}%0A` +
                    `📅 *তাৰিখ:* ${date}%0A` +
                    `🛣️ *যাত্ৰাৰ প্ৰকাৰ:* ${tripType === 'local' ? units + ' KM' : units + ' দিন'}%0A` +
                    `💰 *আনুমানিক ভাড়া:* ${fare}`;

    const myPhoneNumber = "919876543210"; // আপোনাৰ WhatsApp নম্বৰ
    window.open(`https://wa.me/${myPhoneNumber}?text=${message}`, '_blank');
});

// পেজ লোড হ'লেই প্ৰথমবাৰ অটো কেলকুলেট কৰা
calculateFare();


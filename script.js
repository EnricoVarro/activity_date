let selectedActivity = "";

function selectActivity(element, activity) {
    const allCards = document.querySelectorAll('.activity-card');
    allCards.forEach(card => card.classList.remove('selected'));

    element.classList.add('selected');
    selectedActivity = activity;

    const customInputContainer = document.getElementById('custom-activity-container');
    if (activity === 'Others') {
        customInputContainer.style.display = 'block';
    } else {
        customInputContainer.style.display = 'none';
    }
}

function sendWhatsApp() {
    const dateInput = document.getElementById('date').value;
    const timeInput = document.getElementById('time').value;
    let finalActivity = selectedActivity;

    if (selectedActivity === 'Others') {
        const customValue = document.getElementById('custom-activity').value;
        if (!customValue) {
            alert("Kasi tau dulu anjay mau ngapain");
            return;
        }
        finalActivity = customValue;
    }

    if (!dateInput || !timeInput || !finalActivity) {
        alert("Isi dulu semuanya ZARAAAAA");
        return;
    }

    const myPhoneNumber = "6281299621600";
    const textMessage = `Haii Alcap! Udah dipilih jadwalnya ya:%0A%0A` +
                        `Date: ${dateInput}%0A` +
                        `Time: ${timeInput}%0A` +
                        `Activity: ${finalActivity}%0A%0A` +
                        `See u`;
    
    window.open(`https://wa.me/${myPhoneNumber}?text=${textMessage}`, '_blank');
}
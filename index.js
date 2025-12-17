let current = 1;
const total = 5;


function updatePages() {
    for (let i = 1; i <= total; i++) {
        const page = document.getElementById(`p${i}`);
        if (i < current) {
            page.style.transform = "rotateY(-180deg)";
        } else {
            page.style.transform = "rotateY(0deg)";
        }
    }
}


function nextPage() {
    if(current < total) current++;
    updatePages();
}


function prevPage() {
    if(current > 1) current--;
    updatePages();
}
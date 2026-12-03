function updateDateTime() {
	const now = new Date();

	const formattedDate = now.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
	const staffId = "Staff S001";

	const datetimeEl = document.getElementById("datetime");
	if (datetimeEl) {
		datetimeEl.textContent = `${formattedDate} · ${staffId}`;
	}

	const actTodayEl = document.getElementById("actTodaydate");
	if (actTodayEl) {
		actTodayEl.textContent = `${actTodayEl.textContent}${formattedDate}`;
	}
	
	const date = document.getElementById("date");
	if (date) {
		date.textContent = `${formattedDate}`;
	}
}

updateDateTime();

const verify = document.getElementById("verifySearchBar");
const status = document.getElementById("status");
const statusHolder = document.getElementById("statusHolder");
const searcher = document.getElementById("searcher");

searcher.addEventListener("click", runVerification);


function runVerification(){
	verify.value = verify.value.toUpperCase();
	let checkID = verify.value.trim();

	if (checkID === "C0001" || checkID === "ABC1234"){
		status.textContent = "Sample match · Repeating customer";
		status.style.color = "#176B4E";
		statusHolder.style.backgroundColor = "#E9F6EF";
	} 
	else if (checkID === "C0002" || checkID === "ABC5678"){
		status.textContent = "No records · New customer";
		status.style.color = "#176B4E";
		statusHolder.style.backgroundColor = "#E9F6EF";
	} 
	else if (checkID === "C0003" || checkID === "EFG5678"){
		status.textContent = "Banned · DO NOT ENTERTAIN";
		status.style.color = "#AB3540";
		statusHolder.style.backgroundColor = "#FDEEF0";
	} 
	else if (checkID === ""){
		status.textContent = "Vehicle plate / customer ID status will show here!";
		status.style.color = "#888888";
		statusHolder.style.backgroundColor = "#eeeeee";
	} 
	else{
		status.textContent = "No records · New customer";
		status.style.color = "#176B4E";
		statusHolder.style.backgroundColor = "#E9F6EF";
	} 
}

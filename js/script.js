
console.log("Coastal Weather Dashboard Loaded Successfully!");
const alerts=[
    {
        "id": 1,
        "title": "Severe Weather Alert",
        "severity": "Severe",
        "zone": "Mumbai",
        "description": "Strong winds and rough sea conditions expected.",
        "windSpeed": "65 km/h",
        "waveHeight": "3.5 metres",
        "updated": "Today, 10:30 AM"
    },
    {
        "id": 2,
        "title": "High Wave Alert",
        "severity": "Warning",
        "zone": "Ratnagiri",
        "description": "High waves expected along the coastal region.",
        "windSpeed": "45 km/h",
        "waveHeight": "2.8 metres",
        "updated": "Today, 09:45 AM"
    },
    {
        "id": 3,
        "title": "Strong Wind Alert",
        "severity": "Advisory",
        "zone": "Goa",
        "description": "Moderate winds may affect small fishing boats.",
        "windSpeed": "30 km/h",
        "waveHeight": "1.5 metres",
        "updated": "Today, 09:00 AM"
    },
    {
        "id": 4,
        "title": "Heavy Rain Alert",
        "severity": "Warning",
        "zone": "Konkan",
        "description": "Heavy rainfall may reduce visibility near the coast.",
        "windSpeed": "40 km/h",
        "waveHeight": "2 metres",
        "updated": "Today, 08:30 AM"
    }
]
        // Loading State
function showLoading() {
    const alertsContainer = document.getElementById("alertsContainer");

    alertsContainer.innerHTML = "";

    const message = document.createElement("div");
    message.className = "state-message";
    message.textContent = "Loading weather alerts....";

    alertsContainer.appendChild(message);
}
      //  Error State
function showError() {
    const alertsContainer = document.getElementById("alertsContainer");

    alertsContainer.innerHTML = "";

    const message = document.createElement("div");
    message.className = "state-message";
    message.textContent = "Unable to load weather alerts. Please try again.";

    alertsContainer.appendChild(message);
}
function displayAlerts(alerts) {
const alertsContainer = document.getElementById("alertsContainer")
                        alertsContainer.innerHTML= ' ';

        //Empty state

if(alerts.length===0){
    alertsContainer.textContent='No Weather record  found.';
    return;
}
alerts.forEach(items => {const card = document.createElement("div");
    card.className = "alert-card";

    const title = document.createElement("h3");
    title.textContent = items.title;
    card.appendChild(title);

    const severity = document.createElement("span");
    severity.textContent = items.severity
    if(items.severity.toLowerCase() == "severe"){
        severity.className = "severe"
    } else if(items.severity.toLowerCase() == "warning" )
        {
        severity.className ="warning"
    }
    else{
        severity.className = "advisory"
    }
    card.appendChild(severity);
    
    
    const description = document.createElement("p");
    description.textContent = items.description
    card.appendChild(description);
    
    const zone = document.createElement("h2");
    zone.textContent = items.zone
    card.appendChild(zone);
    
    const wind_Speed = document.createElement("p");
    wind_Speed.textContent = "Wind Speed"+ " : "+ items.windSpeed
    card.appendChild(wind_Speed);
    
    const Wave_Height = document.createElement("p");
    Wave_Height.textContent = "Wave Height"+" : "+ items.waveHeight
    card.appendChild(Wave_Height);
    
    const Last_updated = document.createElement("p");
    Last_updated.textContent ="last updated:" +  items.updated
    card.appendChild(Last_updated);

    const detailsLink = document.createElement("a");
    detailsLink.textContent = "view more Details";
    detailsLink.href = "#";

    detailsLink.addEventListener("click" , function(event){
        event.preventDefault();
        openAlertModal(items);
    });
    card.appendChild(detailsLink)
    document.getElementById("alertsContainer").appendChild(card)
    
});
}
                // search html dyanmic//

const search_input = document.getElementById("search-input");
    
search_input.addEventListener("input",applyFilters);
{
    const search_value=search_input.value.toLowerCase();

    const filtered_alerts = alerts.filter(items =>
        items.title.toLowerCase().includes(search_value) ||
        items.severity.toLowerCase().includes(search_value) ||
        items.description.toLowerCase().includes(search_value) ||
        items.zone.toLowerCase().includes(search_value)
    
    );
        
        
        displayAlerts(filtered_alerts);
    };

            //Dropdown Alert filter Dyanmic//

const severity_filter = document.getElementById("severityfilter");
severity_filter.addEventListener("change",applyFilters);
 {
const severity_filter_value = severity_filter.value.toLowerCase();
const severity_filters = alerts.filter(item =>
{
if(severity_filter_value === "all"){
    return true;
}
else {
    return  item.severity.toLowerCase() === severity_filter_value;
     
}
}
)
 displayAlerts(severity_filters);
};

function applyFilters(){
const searchValue = search_input.value.toLowerCase().trim();
const severityValue = severity_filter.value.toLowerCase().trim();
const CommonValue =alerts.filter(items =>{
const searchCondition = items.title.toLowerCase().includes(searchValue) ||
                        items.severity.toLowerCase().includes(searchValue) ||
                        items.description.toLowerCase().includes(searchValue) ||
                        items.zone.toLowerCase().includes(searchValue) 
const severeCondition = severityValue === "all" ||
                        items.severity.toLowerCase() === severityValue;
    return searchCondition && severeCondition;

});
    displayAlerts(CommonValue)
}

                //Reset Button//
            
const Reset_button = document.getElementById("reset");
Reset_button.addEventListener("click", function() {
search_input.value="";
search_input.placeholder = "search city,Alerts";

severity_filter.value='all';
applyFilters();

})

function openAlertModal(items){
    const modal = document.getElementById("alertModal");
    const closemodal = document.getElementById("closemodal").addEventListener("click" , function(){
        modal.classList.remove("show");
    });
      modal.addEventListener("click" , function(event){
        if(event.target === modal){
        modal.classList.remove("show");
        }
    });
    document.getElementById("modalTitle").textContent = items.title;
    document.getElementById("modalseverity").textContent = items.severity;
    document.getElementById("modalzone").textContent = items.zone;
    document.getElementById("modalDescription").textContent = items.description;
    document.getElementById("modalwind").textContent = items.windSpeed;
    document.getElementById("modalWave").textContent = items.waveHeight;

    document.getElementById("modalSafety").textContent =
    "follow our offical website for more information about sea weather stay safe, Stay happy.";

    modal.classList.add("show")

}



showLoading();

setTimeout(function(){
    try{
        if (!Array.isArray(alerts)){
            throw new error("invalid alert data")
        }
   
        displayAlerts(alerts)
    } catch(error){
        console.error(error);
        showError();
    }
}, 1000);


    


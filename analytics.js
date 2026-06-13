/* ===========================
   DATA SOURCE
=========================== */

const API =
"https://api.data.gov.my/data-catalogue?id=blood_donations_state";

const BACKUP =
"./blood_donations_state.csv";

let stateChart = null;
let bloodChart = null;


/* ===========================
   MAIN
=========================== */

async function loadData() {

try {

showStatus("Loading API...");

const rows =
await fetchAPI();

render(rows);

showStatus(
"Loaded from Data.gov.my"
);

}

catch(apiError){

console.log(
"API failed:",
apiError
);

try{

showStatus(
"Using backup..."
);

const rows =
await fetchBackup();

render(rows);

showStatus(
"Loaded"
);

}

catch(fileError){

console.log(
fileError
);

showStatus(
"Failed"
);

}

}

}


/* ===========================
   FETCH API
=========================== */

async function fetchAPI(){

const response =
await fetch(API);

if(!response.ok){

throw Error(
"API unavailable"
);

}

const raw =
await response.json();

let rows =
raw.data ||
raw.results ||
raw;

if(
!Array.isArray(rows)
){

throw Error(
"Invalid API format"
);

}

const clean =
cleanData(rows);

/* detect broken zero data */

const total =
clean.reduce(
(a,b)=>
a+b.donation,
0
);

if(total===0){

throw Error(
"API returned zero"
);

}

return clean;

}


/* ===========================
   FETCH BACKUP JSONL
=========================== */

async function fetchBackup(){

    const response = await fetch(BACKUP);

    if(!response.ok){
        throw Error("Cannot open CSV");
    }

    const text = await response.text();

    const lines = text.trim().split("\n");

    const rows = [];

    for(let i = 1; i < lines.length; i++){

        const cols = lines[i].split(",");

        rows.push({
            date: cols[0],
            state: cols[1],
            blood_type: cols[2],
            donations: Number(cols[3]) || 0
        });

    }

    return cleanData(rows);
}

/* ===========================
   CLEAN DATA
=========================== */

function cleanData(rows){

return rows
.filter(
r=>
r.state &&
r.donations
)

.map(
r=>({

state:
r.state,

blood:
r.blood_type ||

"Unknown",

donation:
Number(
r.donations
)||0

})
);

}


/* ===========================
   RENDER
=========================== */

function render(data){

drawTotal(data);

drawState(data);

drawBlood(data);

}


/* ===========================
   STATUS
=========================== */

function showStatus(text){

document
.getElementById(
"status"
)
.textContent =
text;

}


/* ===========================
   TOTAL
=========================== */

function drawTotal(data){

const total =
data.reduce(
(a,b)=>
a+b.donation,
0
);

document
.getElementById(
"totalDonation"
)
.textContent =

total
.toLocaleString();

}


/* ===========================
   STATE CHART
=========================== */

function drawState(data){

if(stateChart){

stateChart.destroy();

}

const grouped =
{};

data.forEach(
x=>{

grouped[
x.state
]=

(
grouped[
x.state
]

||

0

)

+

x.donation;

}
);

stateChart =

new Chart(

document
.getElementById(
"stateChart"
),

{

type:
"bar",

data:{

labels:

Object.keys(
grouped
),

datasets:[{

label:
"Donations",

data:

Object.values(
grouped
)

}]

},

options:{

responsive:true,
maintainAspectRatio:false

}

}

);

}


/* ===========================
   BLOOD CHART
=========================== */

function drawBlood(data){

if(bloodChart){

bloodChart.destroy();

}

const grouped =
{};

data.forEach(
x=>{

grouped[
x.blood
]=

(
grouped[
x.blood
]

||

0

)

+

x.donation;

}
);

bloodChart =

new Chart(

document
.getElementById(
"bloodChart"
),

{

type:
"pie",

data:{

labels:

Object.keys(
grouped
),

datasets:[{

data:

Object.values(
grouped
)

}]

},

options:{

responsive:true

}

}

);

}


/* ===========================
   START
=========================== */

loadData();
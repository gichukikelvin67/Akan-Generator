// constants and data configartion

const daysOfWeek=["Sunday", "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const maleNames=["Kwasi","Kwadwo","Kwabena","Kwaku","Yaw", "Kofi","Kwame"];
const femaleNames=["Akosua","Adwoa", "Abenaa","Akua","Yaa","Afua","Ama"];


//color theme
const dayColors=["#FFD700",//sunday
   "#3498db", //monday
   "#2ecc71",//tuesday
   "#9b59b6", //wednesday
   "#eb7e22", //thursday
   "#e74c3c", //friday
   "#1abc9c", // saturday
];

//Fun emojis
const dayEmojis=["☀️", "🌙", "🔥", "⚡", "🌳", "🎉", "🎨"];

//Dom element selection
const akanForm=document.getElementById("akan-form");
const birthDateInput=document.getElementById("birth-date");
const dateError=document.getElementById("date-error");
const genderError=document.getElementById("gender-error");
const resultBox=document.getElementById("result-box");

//birth date calculations
function calculateAge(birthDate){
    const today=new Date();
    let age= today.getFullYear() -birthDate.getFullYear();
    const monthDifference= today.getMonth() -birthDate.getMonth();
    if(monthDifference < 0 || (monthDifference=== 0 && today.getDate()<birthDate.getDate())){
       age--; 
    }
    return age;
}
function resetErrors(){
    dateError.style.display="none";
    dateError.textContent="";
    genderError.style.display="none";
    genderError.textContent="";
}

akanForm.addEventListener("submit", function(event){
    event.preventDefault();
    resetErrors();

    const dateValue=birthDateInput.value;
    const genderSelection=document.querySelector('input[name="gender"]:checked');
    let isValid=true;


    if (!dateValue){
        dataError.textContent="please select your birth date.";
        dateError.style.display="block";
        isValid= false;
    }else{
        const selectedDate=new Date(dateValue);
        const today= new Date();

        today.setHours(0,0,0,0);

        if(selectedDate > today){
            dateError.textContent="Birth date cannot be in the future.";
            dateError.style.display="block";
            isValid=false;
        }
        }
        if(!genderSelection){
            genderError.textContent="please select your gender.";
            genderError.style.display="block";
            isValid=false;
        }
        if(!isValid){
            resultBox.style.display="none";
            return;
        }
        const birthDate=new Date (dateValue);
        const dayIndex=birthDate.getDay();
        const dayName= daysOfWeek[dayIndex];
        const gender=genderSelection.value;

        const akanName=(gender==="male")? maleNames[dayIndex] :femaleNames[dayIndex];
        const activeEmojis=dayEmojis[dayIndex];
        resultBox.textContent=`You were born on a ${dayName}.Your Akan name is${akanName}.You are${calculateAge(birthDate)} years old! ${activeEmojis}`;
        resultBox.style.display="block";
        
        document.body.style.backgroundColor=dayColors[dayIndex];

    });

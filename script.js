const button =
document.getElementById(
"calculateBtn"
);

button.addEventListener(
"click",
calculateAge
);

function calculateAge(){

    const dobInput =
    document.getElementById(
    "dob"
    ).value;

    const result =
    document.getElementById(
    "result"
    );

    if(dobInput===""){

        result.innerHTML =
        "Please select DOB";

        return;
    }

    const dob =
    new Date(dobInput);

    const today =
    new Date();

    if(dob > today){

        result.innerHTML =
        "Invalid Date";

        return;
    }

    let years =
    today.getFullYear()
    -
    dob.getFullYear();

    let months =
    today.getMonth()
    -
    dob.getMonth();

    let days =
    today.getDate()
    -
    dob.getDate();

    if(days < 0){

        months--;

        const lastMonthDays =
        new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        days += lastMonthDays;
    }

    if(months < 0){

        years--;

        months += 12;
    }

    result.innerHTML =

    `Age:
    ${years} Years,
    ${months} Months,
    ${days} Days`;
}
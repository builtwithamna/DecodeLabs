function generateResume() {

    
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let objective = document.getElementById("objective").value;
    let education = document.getElementById("education").value;
    let skills = document.getElementById("skills").value;
    let experience = document.getElementById("experience").value;

  
    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        address === ""
    ) {
        alert("Please fill all required fields.");
        return;
    }

    
    document.getElementById("rName").innerHTML = name;
    document.getElementById("rEmail").innerHTML = email;
    document.getElementById("rPhone").innerHTML = phone;
    document.getElementById("rAddress").innerHTML = address;
    document.getElementById("rObjective").innerHTML = objective;
    document.getElementById("rEducation").innerHTML = education;
    document.getElementById("rSkills").innerHTML = skills;
    document.getElementById("rExperience").innerHTML = experience;

    
    document.getElementById("formSection").style.display = "none";

   
    document.getElementById("resumePage").style.display = "block";
}
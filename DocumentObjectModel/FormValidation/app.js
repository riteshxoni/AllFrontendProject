function register(e)
{
    e.preventDefault(e);
    let input = document.getElementsByTagName("input");
    let name  = input[0].value;
    let email = input[1].value;
    let pass1 = input[2].value;
    let pass2 = input[3].value;
    let msg = document.querySelector("#msg");
    
    if(name==''||email==''||pass1==''|pass2=='')
    {
        msg.innerHTML = "Please fill out all the fields";
        msg.className="alert alert-danger";
    }
    else
    {
        if(name.length < 3)
        {
            msg.className="alert alert-danger";
            msg.innerHTML = "Name must be atleast three letters";
        }
        else if(!/^[a-zA-Z]+$/.test(name))
        {
            msg.className="alert alert-danger";
            msg.innerHTML = "Name can only contain letters and spaces";
        }
        else if(!/^\S+@\S+\.\S+$/.test(email))
        {
            msg.className="alert alert-danger";
            msg.innerHTML = "Enter a valid email address";
        }
        else if(pass1.length < 6 || pass2.length < 6)
        {
            msg.className="alert alert-danger";
            msg.innerHTML = "Password must be at least 6 characters long";
        }
        else if(pass1 != pass2)
        {
            msg.className="alert alert-danger";
            msg.innerHTML = "Password must be same";
        }
        else
        {
            msg.className = "alert alert-success";
            msg.innerHTML = name+" is registered with email "+email;
        }
    }
}

let form = document.getElementById("regForm");
form.addEventListener('submit',register,false);



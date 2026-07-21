
//Task 1 - Employee Profile:
let employe_name="Priya";
let employe_id="EMP204";
let employe_depart="Full Stack Developer";
let employe_salary=50000;
let is_permanent=true;

console.log("Name:",employe_name);                   //Name: Priya
console.log("Employee ID:",employe_id);              //Employee ID: EMP204
console.log("Department:",employe_depart);          //Department: Full Stack Developer
console.log("Salary:",employe_salary);              //Salary: 50000
console.log("Permanent:",is_permanent);             //Permanent: true


//Task-2 - Student Details:
let student={
    Name:"Priya",
    Age:29,
    Course:"Full Stack Developer",
    College:"ABC College",
    Passed:true
}

console.log("Student Name:",student.Name);                    //Student Name: Priya
console.log("Course:",student.Course);                        //Course: Full Stack Developer
console.log("Passed Status:",student.Passed);                 //Passed Status: true


//Task-3 - Shopping Cart:
let shop=["Milk","Rice","Oil","Sugar","Soap"];
console.log(shop[0]);                                        //Milk
console.log(shop[2]);                                        //Oil
console.log(shop[shop.length-1]);                           //Soap
console.log(shop.length);                                     //5


//Task-4 - Company Employee Database:
let comapny_emp= {
    name:"Priya",
    designation:"Full Stack Developer",
    slaray:50000,
    skills:["HTML","CSS","JAVASCRIPT","REACT"]

}
console.log("Employee Name:",comapny_emp.name);               //Priya
console.log("Designation:",comapny_emp.designation);          //Full Stack Developer
console.log("Second Skill:",comapny_emp.skills[1]);           //CSS


//Task - 5 -Salary Calculations:
let basic_salary=25000;
let bonus=5000;
let expected_salary=basic_salary+bonus;
console.log("Expected Salary:",expected_salary);               //Expected Salary:30000


//Task - 6 -GST Calculator:
let product_price=4500;
let gst=18;

let gst_amt=product_price*gst/100;
let final_amt=product_price+gst_amt;

console.log("GST Amount:",gst_amt);                           //GST Amount:810
console.log("Final AMOUNT:",final_amt)                        //Final Amount:5310


//Task 7 - Even or Odd:
let number=6;
console.log("The Entered Number is:",number)
console.log((number%2==0? "The Number is Even" : "The Number is Odd"));     //The Number is Even


//Task 8 - Login System: 
let user_name="admin";
let password=12345;
if(user_name=="admin" && password==12345){
    console.log("Login Successful");                          //Login Successful
}
else{
    consle.log("Invalid Credentials");
}
  

//Task 9 - Voting Eligibility:
let age=20;
console.log("The Entered Age is:",age);
console.log((age>=18 ? "Eligible for Vote" : "Not Eligible"));        //Eligible for vote


//Task 10 - EMI Eligibility:
let salary = 40000;
let experience = 3;

if(salary>30000 && experience>=2)
{
    console.log("Eligible");                                         //Eligible
    
}
else{
    console.log("Not Eligible");
    
}

//Task 11 - Product Discount
let price=5000;
let discount=10;

let discount_amount=price*discount/100;
let final_price=price-discount_amount;

console.log("Discount Amount",discount_amount);                   //500
console.log("Final Price",final_price);                           //4500


//Task 12 - User Registration:
let userr_name = "PriyaPraveenkumar";
let userr_email ="priyapraveen@gmail.com";
let userr_phone=9632587410;
let userr_city="coimabtore";

console.log("Name:",userr_name);                                 //Name: PriyaPraveenkumar
console.log("Email:",userr_email);                               //Email: priyapraveen@gmail.com
console.log("Phone:",userr_phone);                               //Phone: 9632587410
console.log("City:",userr_city);                                 //City: coimabtore


//Task 13 - Social Media Profile:
let media={
    media_username:"Nidhin_ps",
    followers:5000,
    following:24,
    posts:42,
    verified:true
}
console.log("User Name:",media.media_username);                 //User Name: Nidhin_ps
console.log("Followers:",media.followers);                     //Followers: 5000
console.log("Verified Status:",media.verified);                //Verified Status: true


//Task 14 - Restaurant Menu:
let menu = ["Idli","Dosa","Poori","Meals","Parotta"];

console.log("Second Item:",menu[1]);                           //Second Item: Dosa
console.log("Fourth Item:",menu[3]);                           //Fourth Item: Meals
console.log("Last Item:",menu[menu.length-1]);                 //Last Item: Parotta


//Task 15 - Banking System:
let acc_bal=25000;
let withdraw=8000;
let rem_bal=acc_bal-withdraw;

console.log("Remaining Balance:",rem_bal);                    //Remaining Balance: 17000


//Task 16 - Mobile Store:
let mobile_price=25000;
let exchange=5000;
let coupon=2000;
let final_amount=mobile_price-exchange-coupon;
console.log("Calculated Final Amount",final_amount);             //Calculated Final Amount 18000


//Task 17 - Employee Promotion:
let emp_experience=5;
let performance=true;
if(emp_experience>=5 && performance ==true){
    console.log("Promotion Approved");                            //Promotion Approved
    }
    else{
        console.log("Promotion Pending");   
}


//Task 18 - Movie Ticket:
let ticket_price=180;
let people=5;
let total_amount=ticket_price*people;
console.log("Total Amount:",total_amount);                            //Total Amount:900


//Task 19 - Weather App:
let temperature=38;
console.log(temperature > 35 ? "Hot Day" : "Normal Weather");          //Hot Day


//Task 20 - Mini HR Management:
let employee = {
    empCode: "EMP204",
    name: "PriyaPraveenkumar",
    department: "FullStack",
    designation: "Full Stack Python Developer",
    salary: 28000,
    skills: ["HTML","CSS","JavaScript","React","Python"],
    permanent: true
}
console.log("Employee Code:",employee.empCode);                          //Employee Code: EMP204
console.log("Employee Name:",employee.name);                             //Employee Name: PriyaPraveenkumar
console.log("Department:",employee.department);                          //Department: FullStack
console.log("Salary:",employee.salary);                                  //Salary: 28000
console.log("Last Skill:",employee.skills[employee.skills.length-1]);    //Last Skill: Python
console.log("Permanent Status:",employee.permanent);                     //Permanent Status: true



















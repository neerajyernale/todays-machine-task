const cl = console.log;
const nameControl = document.getElementById('name');
const usernameControl = document.getElementById('username');
const emailControl = document.getElementById('email');
const phoneControl = document.getElementById('Phone');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');
const userForm = document.getElementById('userForm');
const userContainer  = document.getElementById('userContainer');
const spinner = document.getElementById('spinner');

let userArr = [];


let baseURL = "https://jsonplaceholder.typicode.com"


function fetchUSer(){
    let xhr = new XMLHttpRequest();
    let postUrl = `${baseURL}/users`;
    xhr.open('GET',postUrl);
    xhr.send(null)
    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            userArr = JSON.parse(xhr.response);
            createUser(userArr.reverse());
            cl(userArr);

        }else{
            cl('something went wrong')
        }

    }
}
fetchUSer();


function createUser(arr){
    let result = '';
    arr.forEach((user,i)=>{
        result+=`
        <tr id="${user.id}">
        <td>${userArr.length-i}</td>
        <td>${user.name}</td>
        <td>${user.username}</td>
        <td>${user.email}</td>
        <td>${user.phone}</td>
        <td> <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button></td>
        <td><button class="btn btn-danger btn-sm" onclick="onRemove(this)">Delete</button></td>
        </tr>`
    });
    userContainer.innerHTML = result;
}

function onCreate(eve){
    eve.preventDefault();
    spinner.classList.remove('d-none');
    let newObj = {
        name:nameControl.value,
        username:usernameControl.value,
        email:emailControl.value,
        phone:phoneControl.value,
    }
    userArr.push(newObj);
  let postUrl = `${baseURL}/users`;
    let xhr = new XMLHttpRequest();
    xhr.open('POST',postUrl);
    xhr.send(JSON.stringify(newObj))
    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299 ){
            let response = JSON.parse(xhr.response);
            let tr = document.createElement('tr');
            tr.id = response.id;
            tr.innerHTML = `<td>${userArr.length}</td>
        <td>${newObj.name}</td>
        <td>${newObj.username}</td>
        <td>${newObj.email}</td>
        <td>${newObj.phone}</td>
        <td> <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button></td>
        <td><button class="btn btn-danger btn-sm" onclick="onRemove(this)">Delete</button></td>`
        Swal.fire({
        title: "Added!",
        text: "New User has been added.",
        icon: "success"
         })
    spinner.classList.add('d-none');

        userContainer.prepend(tr);
       

        userForm.reset();
        }
    }
}
userForm.addEventListener('submit',onCreate);

function onRemove(ele){
    spinner.classList.remove('d-none');

    let removeId = ele.closest('tr').id;
    let editUrl = `${baseURL}/users/${removeId}`;

    let xhr = new XMLHttpRequest();
    xhr.open('DELETE',editUrl);
    xhr.send();

    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            ele.closest('tr').remove();
            Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
            }).then((result) => { 
            if (result.isConfirmed) Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success"
            });
            });
        spinner.classList.remove('d-none');


        }
    }
}

function onEdit(ele){
    spinner.classList.remove('d-none');

    let editId = ele.closest('tr').id;
    localStorage.setItem('editId',editId);
    let editUrl =  `${baseURL}/users/${editId}`;

    let xhr = new XMLHttpRequest();
    xhr.open('GET',editUrl);
    xhr.send();

    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            let editObj = JSON.parse(xhr.response);

            nameControl.value = editObj.name;
            usernameControl.value = editObj.username;
            emailControl.value = editObj.email;
            phoneControl.value = editObj.phone;
            


            addBtn.classList.add('d-none');
            updateBtn.classList.remove('d-none');
            spinner.classList.add('d-none');
         
        }
        
    }
}
function onupdate(){
    spinner.classList.remove('d-none');

    let updateId = localStorage.getItem('editId');
    let updateObj = {
        name: nameControl.value,
        username: usernameControl.value,
        email: emailControl.value,
        phone: phoneControl.value,
    };

    let updateUrl = `${baseURL}/users/${updateId}`;
    let xhr = new XMLHttpRequest();
    xhr.open('PATCH', updateUrl);
    
    xhr.send(JSON.stringify(updateObj));

    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <= 299){
            let tr = document.getElementById(updateId).children;
            tr[1].innerHTML = updateObj.name;
            tr[2].innerHTML = updateObj.username;
            tr[3].innerHTML = updateObj.email;
            tr[4].innerHTML = updateObj.phone;

            spinner.classList.add('d-none'); 
            addBtn.classList.remove('d-none');
            updateBtn.classList.add('d-none');
            localStorage.removeItem('editId'); 

            Swal.fire({
                title: "Updated!",
                text: "User has been updated.",
                icon: "success"
            });

            userForm.reset();
        }
    };
}


updateBtn.addEventListener('click',onupdate);



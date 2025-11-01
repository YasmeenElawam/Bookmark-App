// ===========> Html Elements
var siteNameInput = document.getElementById("InputBookmark");
var urlInput = document.getElementById("InputURL");
var bookmarksContainer =document.getElementById("bookmarks");

// console.log(siteNameInput)
// console.log(urlInput)




// =============> App Variables
// localStorage.clear()
// var bookmarksList = []

var bookmarksList = JSON.parse(localStorage.getItem('bookmarksList')) || [];

displayAllBookmarks();

var siteNameRegex = /^[A-Za-z ]{3,}$/
var urlRegex = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)/



// ==============> Functions 
function addBookmark() {
    // console.log("Bookmark Added");
    var isValid= validateInput(siteNameRegex,siteNameInput) && 
                validateInput(urlRegex,urlInput)
    
    if (isValid === true){
        var bookmark={
        siteName: siteNameInput.value,
        url:urlInput.value
    }
    bookmarksList.push(bookmark);
    console.log(bookmarksList);
    localStorage.setItem('bookmarksList',JSON.stringify(bookmarksList));
    displayBookmark(bookmarksList.length - 1);
    }
    else{
        Swal.fire({
        icon: "error",
        title: "Site Name or Url is not valid, Please follow the rules below :",
        text: `  [ 1 ] Site name must contain at least 3 characters [ 2 ] Site URL must be a valid one`,
        
});
    }
}

function displayBookmark(index){
    
    var bookmarkRow = `
        <tr class="py-2 d-flex flex-row justify-content-around text-center">
                <td>${index+1}</td>
                <td>${bookmarksList[index].siteName}</td>
                <td>
                    <button type="button" onclick="visitUrl(${index})" id class="btn btn-success p-2"><i class="fa-solid fa-eye text-light me-1"></i>Visit</button>

                </td>
                <td>
                    <button type="button" onclick="deleteBookmark(${index})" class="btn btn-danger p-2"><i class="fa-solid fa-trash text-light me-1"></i>Delete</button>

                </td>
            </tr>
    
    `
    bookmarksContainer.innerHTML += bookmarkRow;
}

function displayAllBookmarks(){
    for(var i =0 ; i<bookmarksList.length ; i++){
        displayBookmark(i)
    }
}

function deleteBookmark(index){
    bookmarksList.splice(index,1);
    localStorage.setItem('bookmarksList',JSON.stringify(bookmarksList));
    bookmarksContainer.innerHTML='';
    displayAllBookmarks();
}

function visitUrl(index){
    var siteUrl=bookmarksList[index].url;
    console.log(siteUrl);
    window.open(siteUrl,'_blank');
    

}

function validateInput(regex , inputName) {
    if (regex.test(inputName.value)) {
        console.log("correct");
        inputName.classList.remove("is-invalid");
        inputName.classList.add("is-valid");
        return true;

    }else{
        console.log("NO");        
        inputName.classList.remove("is-valid");
        inputName.classList.add("is-invalid");
        return false;
        
    }
}
// function validateSiteName() {
//     if (siteNameRegex.test(siteNameInput.value)) {
//         console.log("correct");
//         siteNameInput.classList.remove("is-invalid");
//         siteNameInput.classList.add("is-valid");

//     }else{
//         console.log("NO");        
//         siteNameInput.classList.remove("is-valid");
//         siteNameInput.classList.add("is-invalid");

        
//     }
// }
// function validateUrl() {
//     if (urlRegex.test(urlInput.value)) {
//         console.log("correct");
//         urlInput.classList.remove("is-invalid");
//         urlInput.classList.add("is-valid");

//     }else{
//         console.log("NO");        
//         urlInput.classList.remove("is-valid");
//         urlInput.classList.add("is-invalid");

        
//     }
// }
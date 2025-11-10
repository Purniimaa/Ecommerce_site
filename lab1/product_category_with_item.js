    class EcommerceStore{
    constructor(){
        this.categories = {};
    }

    createCategory(categoryName){
        // validation of duplicate category
        if(this.categories[categoryName]){
            // alert("Category : " + categoryName + " already exists")
            console.log("Category : " + categoryName + " already exists")
        }else{
            this.categories[categoryName] = [];
            console.log("category created: ", this.categories)
        }
      
        // displaying category in html
        let olEle = document.getElementById("category")
        // olEle.innerHTML = "<li>Apple</li>"
        let categoryNames = Object.keys(this.categories)
        olEle.innerHTML = categoryNames.map(
            (category, index)=>{
                // using template literal
                return `<li>${category}</li>`
            }
        ).join(" ")
        
        this.UpdateUI()

    }
    UpdateUI(){
        let olEle = document.getElementById("category")
        let categoryNames = Object.keys(this.categories)
        olEle.innerHTML = categoryNames.map(
            (category,index)=>{
                return `<li key=${index}> ${category} <button id="btn-${category}">Delete</button></li>`
            }
        ).join(" ")
                    this.updateCategoryDropDown(this.categories)
                    this.registerClickEventForDeleteCategory(this.categories)
                    

    }
    updateCategoryDropDown(categories){
        let selectEle= document.getElementById("category-item")

       
    selectEle.innerHTML = Object.keys(this.categories).map(
        (category, index) => {
            return `<option value="${category}">${category}</option>`;
        }
    ).join(" ");
    }
    registerClickEventForDeleteCategory(categories){
        Object.keys(categories).forEach(
            (category, index)=>{
                document.getElementById("btn-"+category).addEventListener(
                    "click",
                    ()=>{
                        console.log("Delete Category : ",category)
                        this.deleteCategory(category)
                    }
                )
            }
        )
    }

    deleteCategory(categoryName){
        if(this.categories[categoryName]){
            delete this.categories[categoryName]
            console.log("category deleted: ", this.categories)
            this.UpdateUI()
        }else{
            console.log("category not found")
        }
    }
}

const store = new EcommerceStore();
store.createCategory("Electronics")
store.createCategory("Clothing")
store.createCategory("Fruit")


let categoryInput = document.getElementById("category-name")
let addCategoryBtn = document.getElementById("add-category")
addCategoryBtn.addEventListener(
    "click",
    ()=>{
        let category = categoryInput.value
        console.log("category from input: ", category)
        if(category === ""){
            alert("Category name is required")
            return;
        }
        store.createCategory(category)
    },
)

let itemForm = document.getElementById("category-item-form")
itemForm.addEventListener(
    "submit",
    (e)=>{
        e.preventDefault()
        console.log("form submitted")
        let selectCategory=document.getElementById("category-item").value
        let selectName=document.getElementById("itm-name").value
        let selectPrice=document.getElementById("itm-price").value
        let addbtn=document.getElementById("add-item").value
        console.log("form value : ",selectCategory,selectName,selectPrice,addbtn)
    }
)

import { Page,Locator, expect } from "@playwright/test";
import { assert, log } from "node:console";
class PIM{
    page:Page
    PIMmenu:Locator
    addPIMBtn:Locator
    firstName:Locator
    lastName:Locator
    savePIMBtn:Locator
    vieName:Locator
    seachLastName:Locator
    searchPIMBtn:Locator
    resultRow:Locator
    selectCheckBox:Locator
    deleteBtn:Locator
    confirmBtn:Locator
    editBtn:Locator
    newName:Locator
    saveEditBtn:Locator
   constructor(page:Page){
        this.page=page
        this.PIMmenu=page.locator("//span[text()='PIM']")
        this.addPIMBtn=page.locator("//button[text()=' Add ']")
        this.firstName=page.locator("//input[@name='firstName']")
        this.lastName=page.locator("//input[@name='lastName']")
        this.savePIMBtn=page.locator("//button[text()=' Save ']")
        this.vieName=page.locator("//h6[@class='oxd-text oxd-text--h6 --strong']")
        this.seachLastName=page.locator("//input[@placeholder='Type for hints...']").first()
        this.searchPIMBtn=page.locator("//button[text()=' Search ']")
        this.resultRow=page.locator("//div[@class='oxd-table-row oxd-table-row--with-border oxd-table-row--clickable']")
        this.selectCheckBox=page.locator("//span[@class='oxd-checkbox-input oxd-checkbox-input--active --label-right oxd-checkbox-input']").nth(1)
        this.deleteBtn=page.locator(".bi-trash")
        this.confirmBtn=page.locator("//button[text()=' Yes, Delete ']")
        this.editBtn=page.locator(".bi-pencil-fill")
        this.newName=page.locator("//input[@name='firstName']")
        this.saveEditBtn=page.locator("//button[text()=' Save ']").first()
     // this.editedName=page.locator("")
   }
   async savePIMMethod(firstname:string,lastname:string){
     await this.PIMmenu.click();
     await expect(this.page.url()).toContain("viewEmployeeList")
     await this.addPIMBtn.click();
     await expect(this.page.url()).toContain("addEmployee")
     await this.firstName.fill(firstname)
     await this.lastName.fill(lastname)
     await this.savePIMBtn.click()
     await this.page.waitForEvent('load')
     await this.page.waitForTimeout(5000)
     await this.page.waitForLoadState('domcontentloaded')
     // console.log(await this.page.url())
     await expect(this.page.url()).toContain("viewPersonalDetails")
    // await expect(this.vieName.innerText()).toBe(firstname+" "+lastname)

}
async editPIMMethod(firstname:string,lastName:string,newName:string){
     await this.page.mouse.wheel(0,1000)
     await this.page.waitForTimeout(2000)
          let data=await this.resultRow.allInnerTexts()
     log(data)
     let count=data.length
     log(count)
     for (let i=0;i<count;i++){
          // await this.resultRow.scrollIntoViewIfNeeded()
          let txt=await this.resultRow.nth(i).innerText()
          // log(txt)
          
          if (txt.includes(lastName)){
               log(txt)
               console.log("data found")
               await this.editBtn.nth(i).click()
               break
          }
     }
     await this.page.waitForEvent('load')
     await this.page.waitForTimeout(5000)
     await this.page.waitForLoadState('domcontentloaded')
     // console.log(await this.page.url())
     await expect(this.page.url()).toContain("viewPersonalDetails")
     await this.newName.fill(newName)
     await this.saveEditBtn.click();
}

async deleteEditedMethod(){

}

async searchEmployeeMethod(lastname:string){
     await this.PIMmenu.click();
     await expect(this.page.url()).toContain("viewEmployeeList")
     
     await this.seachLastName.fill(lastname)
     await this.searchPIMBtn.click()
}
async deleteEmployeeMethod(firstName:string,lastname:string){
     await this.page.mouse.wheel(0,1000)
     await this.page.waitForTimeout(2000)
     let data=await this.resultRow.allInnerTexts()
     log(data)
     let count=data.length
     log(count)
     for (let i=0;i<count;i++){
          let txt=await this.resultRow.nth(i).innerText()
          // log(txt)
          
          if (txt.includes(lastname)){
               // await expect(txt).toBe(lastname)
               log(txt)
               console.log("data found")
               await this.deleteBtn.nth(i).click()
               break
          }
     }
  
     await this.confirmBtn.click()
}

}
export default PIM
import {Page,Locator,expect} from '@playwright/test'
import { log } from 'node:console'
class Admin{
page:Page
adminMenu:Locator
jobTab:Locator
jobTitlesDD:Locator
addBtn:Locator
jobTitle:Locator
saveBtn:Locator
rows:Locator
deleteBtn:Locator
confirmBtn:Locator

constructor(page:Page){
this.page=page
this.adminMenu=page.locator("//span[text()='Admin']")
this.jobTab=page.locator("//span[text()='Job ']")
this.jobTitlesDD=page.locator("//a[text()='Job Titles']")
this.addBtn=page.locator("//button[text()=' Add ']")
this.jobTitle=page.locator("(//input[@class='oxd-input oxd-input--active'])[2]")
this.saveBtn=page.locator("//button[text()=' Save ']")
this.rows=page.locator("//div[@role='row']")
this.deleteBtn=page.locator(".bi-trash")
this.confirmBtn=page.locator("//button[text()=' Yes, Delete ']")
}

async addDeleteMethod(jobTitleValue:string){
    
    await this.adminMenu.click()
    await this.page.waitForEvent("load")
    await expect(this.page.url()).toContain("admin")
    await this.jobTab.click()
    await this.jobTitlesDD.click()
    await this.page.waitForEvent("load")
    await expect(this.page.url()).toContain("viewJobTitleList")
    await this.addBtn.click()
    await this.jobTitle.fill(jobTitleValue)
    await this.saveBtn.click()
    await this.page.waitForEvent("load")
    await expect(this.rows.first()).toBeVisible()
    await expect(this.page.url()).toContain("viewJobTitleList")
    let data=await this.rows.allInnerTexts()
    let count=data.length
    for(let i=0;i<=count;i++){
        let txt=data[i]
        if(txt.includes(jobTitleValue)){
            console.log("record found in the list");
            console.log(txt);
            await this.deleteBtn.nth(i-1).click()
            break           
            
        }
    }
    await this.confirmBtn.click()

}
}
export default Admin
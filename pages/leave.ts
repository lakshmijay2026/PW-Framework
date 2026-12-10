import {Page,Locator,expect} from '@playwright/test'
import { log } from 'node:console'
class Leave{

page:Page
leaveMenu:Locator
configureTab:Locator
leaveTypes:Locator
add:Locator
name:Locator
saveBtn:Locator
row:Locator
deleteBtn:Locator
confirmDelete:Locator

constructor(page:Page){
    this.page=page
    this.leaveMenu=page.locator("//span[text()='Leave']")
    this.configureTab=page.locator("//span[text()='Configure ']")
    this.leaveTypes=page.locator("//a[text()='Leave Types']")
    this.add=page.locator("//button[text()=' Add ']")
    this.name=page.locator("(//input[@class='oxd-input oxd-input--active'])[2]")
    this.saveBtn=page.locator("//button[text()=' Save ']")
    this.row=page.locator("//div[@role='row']")
    this.deleteBtn=page.locator(".bi-trash")
    this.confirmDelete=page.locator("//button[text()=' Yes, Delete ']")

}

async addDeleteLeaveMethod(name:string){
    // await this.page.waitForEvent('load')
    await this.leaveMenu.click();
    await this.configureTab.click()
    await this.leaveTypes.click()
    await this.add.click()
    await this.name.fill(name)
    await this.saveBtn.click()
    await this.page.waitForTimeout(3000)
    await expect(this.row.first()).toBeVisible()
    let data=await this.row.allInnerTexts()
    console.log(data.length);
    for(let i=0;i<data.length;i++){
        let txt=data[i]
        if(txt.includes(name)){
            await this.deleteBtn.nth(i-1).click()
            break
        }
    }
    await this.confirmDelete.click()
    
}





}
export default Leave


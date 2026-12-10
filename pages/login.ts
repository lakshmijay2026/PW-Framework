import { Page,Locator, expect } from "@playwright/test";
import { log } from "node:console";
//import dotenv from "dotenv"
//dotenv.config({override:true})
class Login{
    page:Page
    username:Locator
    password:Locator
    loginBtn:Locator
    userDD:Locator
    logoutBtn:Locator
    constructor(page:Page){
        this.page=page
        this.username=page.locator("//input[@name='username']")
        this.password=page.locator("//input[@name='password']")
        this.loginBtn=page.locator("//button[text()=' Login ']")
        this.userDD=page.locator(".oxd-userdropdown-name")
        this.logoutBtn=page.locator("//a[text()='Logout']")
    }
    async loginMethod(url:string,username:string,password:string){
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginBtn.click()
        console.log(url);
        
        await this.page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
        //await this.page.waitForLoadState('load')
        await expect(this.page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
        log("exited from login method")

    }
    async logoutMethod(){
        await this.userDD.click()
        await this.logoutBtn.click()
    }
}
export default Login
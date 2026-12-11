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

    newlocatorfromjunior:Locator
    newlocatorfromjunior2:Locator

    constructor(page:Page){
        this.page=page
        this.username=page.locator("//input[@name='username']")
        this.password=page.locator("//input[@name='password']")
        this.loginBtn=page.locator("//button[text()=' Login ']")
        this.userDD=page.locator(".oxd-userdropdown-name")
        this.logoutBtn=page.locator("//a[text()='Logout']")

        this.newlocatorfromjunior=page.locator("thisisfromjunior1-correct")
        this.newlocatorfromjunior2=page.locator("new locator by junior 2 after resolving conflict")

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
        console.log("exited from login method")

    }
}
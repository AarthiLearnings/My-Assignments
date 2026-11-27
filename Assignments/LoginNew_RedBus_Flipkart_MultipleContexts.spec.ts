import { test, expect, chromium, webkit } from '@playwright/test';
/* 1. Load Red Bus in an Edge browser instance and verify the page title and URL.  
2. Load Flipkart in a Webkit browser instance and verify the page title and URL.  
Preconditions:  
1. Use Playwright to launch Edge and Webkit.  
2. Create two separate browser instances.  
3. Use the following URLs: o  Red Bus: https://www.redbus.in o  Flipkart: 
https://www.flipkart.com  
Requirements:  
• Red Bus (Edge): o Load the home page and print the page title and current URL.  
Flipkart (Webkit): o Load the home page and print the page title and current URL.  
Hints:  
• Use page.title() to retrieve the page title.  
• Use page.url() to retrieve the current page URL.  */


/* test.only('Launch_RedBus_in_Edge_and_Flipkart_in_WebKit(Multiple Browser Contexts)', async () => {

    // Edge Browser - RedBus
    let edgeBrowser = await chromium.launch({
        channel: 'msedge',
        headless: false
    });

    let redBusPage = await edgeBrowser.newPage();
    await redBusPage.goto('https://www.redbus.in');

    console.log('RedBus Title: ' + await redBusPage.title());
    console.log('RedBus URL: ' + redBusPage.url());

    // WebKit Browser - Flipkart
    let webkitBrowser = await webkit.launch({
        headless: false
    });

    let flipkartPage = await webkitBrowser.newPage();
    await flipkartPage.goto('https://www.flipkart.com');

    console.log('Flipkart Title: ' + await flipkartPage.title());
    console.log('Flipkart URL: ' + flipkartPage.url());

    await edgeBrowser.close();
    await webkitBrowser.close();
}); */

test('RedBus - Launch in Edge and verify title and URL', async () => {

    let browser = await chromium.launch({headless:false,channel:"msedge"}) // waits for the browser to launch
    let context = await browser.newContext()
    let page = await context.newPage()
    
    await page.goto('https://www.redbus.in')// lauching browser 
    await page.waitForTimeout(3000)     

    let title = await page.title();
    let url = page.url();
    console.log('Title of RedBus testcase:', title);
    console.log('URL of RedBus testcase:', url)
    });

test('Flipkart - Launch in Webkit and verify title and URL', async({page})=>{
    await page.goto('https://www.flipkart.com')// lauching browser 
    await page.waitForTimeout(3000)

    let title = await page.title();
    let url = page.url();
    console.log('Title of Flipkart testcase:', title);
    console.log('URL of Flipkart testcase:', url)
    })
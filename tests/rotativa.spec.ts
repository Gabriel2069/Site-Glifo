import {test,expect} from '@playwright/test';

test('the moving print can be skipped and a quick change resolves to the last caption',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/');
 await page.keyboard.press('Tab');
 await expect(page.locator('.frontispicio')).toBeHidden();
 await page.getByRole('button',{name:'Na matriz',exact:true}).click();
 await page.getByRole('button',{name:'Na mesa',exact:true}).click();
 await page.getByRole('button',{name:'Na gravura',exact:true}).click();
 await expect(page.locator('#hero-title')).toHaveAccessibleName('A marca de um gesto.');
 await expect(page.locator('[data-outgoing]')).toHaveCount(0);
 await expect(page.locator('.vinco')).toBeHidden();
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/#trabalhos');
 await expect(page.locator('.frontispicio')).toBeHidden();
});

test('the wheel wraps, follows the keyboard and separates a drag from a link',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/trabalhos/');
 const wheel=page.locator('.rotativa');
 const counter=wheel.locator('.rotativa-nav span');
 await wheel.getByRole('button',{name:'Projeto anterior'}).click();
 await expect(counter).toHaveText('07 / 07');
 await page.keyboard.press('ArrowRight');
 const link=wheel.locator('a[tabindex="0"]');
 await expect(link).toBeFocused();
 await expect(link).toHaveAttribute('href','/trabalhos/glifo/');
 const rect=await link.boundingBox();
 const x=rect!.x+rect!.width/2,y=rect!.y+rect!.height/2;
 await page.mouse.move(x,y);
 await page.mouse.down();
 await page.mouse.move(x-rect!.width*.66,y+3,{steps:8});
 await page.mouse.up();
 await expect(counter).toHaveText('02 / 07');
 await expect(page).toHaveURL(/\/trabalhos\/$/);
 await link.click();
 await expect(page).toHaveURL(/\/trabalhos\/tdv-editorial\/$/);
});

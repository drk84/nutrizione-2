//We can use defer in the script tag to avoid this
/*
document.addEventListener('DOMContentLoaded', function() {

    // Hamburger Menu Toggle
    const hamburgers = document.querySelectorAll('.hamburger-this');
    
    hamburgers.forEach( hamburger => {
        const mq = window.matchMedia('( min-width: 1200px )');


         //Initialize menu overlay
        const menuOverlay = document.createElement('div');
        menuOverlay.classList.add('hamburger-menu-overlay');
        const clonedMenu = hamburger.firstElementChild.cloneNode(true);
        menuOverlay.appendChild(clonedMenu);
        //menuOverlay.appendChild(hamburger.firstElementChild.cloneNode(true));
        document.body.appendChild(menuOverlay);

        //Initialize menu icon
        const hamburgerIcon = document.createElement('div');
        hamburgerIcon.classList.add('hamburger-menu-icon');
        

       
        if ( !mq.matches ){
            console.log( 'Hamburger menu activated' );
            hamburger.replaceChild(hamburgerIcon, hamburger.firstElementChild);
        }
        else{
            console.log( 'Desktop layout activated' );
            
        }
        
        mq.addEventListener('change', function(e) { 
            if ( !e.matches ) {
                console.log( 'Hamburger menu activated' );
                hamburger.replaceChild(hamburgerIcon, hamburger.firstElementChild);
            }
            else{
                console.log( 'Desktop layout activated' );
                hamburger.replaceChild(clonedMenu, hamburgerIcon);
            }
        });
        hamburgerIcon.addEventListener('click', () => {
            menuOverlay.classList.toggle('active');
        });

        menuOverlay.addEventListener('click', (e) => {
            if ( e.target.tagName !== 'A' ){
                menuOverlay.classList.toggle('active');
            }
        });
    });
});
*/
class HamburgerThis{
    
    #menus = [];

    #screenMedia;
    constructor( screenMediaQuery ){
        this.#screenMedia = window.matchMedia( screenMediaQuery);
    }

    get menus(){
        return this.#menus;
    }
    
    /*For each menu, create the overlay menu and relative icon */
    initMenus(){
        const menuNodes =  document.querySelectorAll('.hamburger-this');
        menuNodes.forEach ( (menuNode, index) => {
            
            this.#menus.push({
                originalMenu: menuNode,
                clonedMenuContent: menuNode.firstElementChild.cloneNode(true),
                overlayMenu: this.createOverlayMenu(),
                iconMenu: this.createHamburgerIconMenu()
            });
            document.body.appendChild(this.#menus[index].overlayMenu);
           
            this.#menus[index].iconMenu.addEventListener('click', this.menuClick.bind(this, index));
            this.#menus[index].overlayMenu.addEventListener('click', this.overlayClick.bind(this, index));

        });
       //Check initial screen size
       this.checkScreenSize();
       this.#screenMedia.addEventListener('change', this.screenSizeChange.bind(this));
    }
    
    createOverlayMenu(){
        const overlayMenu = document.createElement('div');
        overlayMenu.classList.add('hamburger-menu-overlay');
        return overlayMenu; 
    }

    createHamburgerIconMenu (){
        const hamburgerIcon = document.createElement('nav');
        hamburgerIcon.classList.add('hamburger-menu-icon');
        return hamburgerIcon;
    }

    menuClick( index, event ){
        console.log(event);
        this.#menus[index].overlayMenu.classList.toggle('active');
    }

    overlayClick (index, event  ){
        if (event.target.tagName !== 'A')
            this.#menus[index].overlayMenu.classList.toggle('active');

    }
    checkScreenSize(){
        if ( !this.#screenMedia.matches ){
            this.#menus.forEach( (menu, index) => {
                this.#menus[index].originalMenu.firstElementChild.replaceWith(this.#menus[index].iconMenu);
                this.#menus[index].overlayMenu.appendChild(this.#menus[index].clonedMenuContent);
            });
        }
    }
    screenSizeChange(){
        if ( !this.#screenMedia.matches ){
            this.#menus.forEach( (menu, index) => {
                this.#menus[index].originalMenu.firstElementChild.replaceWith(this.#menus[index].iconMenu);
                this.#menus[index].overlayMenu.appendChild(this.#menus[index].clonedMenuContent);
            });
        }
        else{
              this.#menus.forEach( (menu, index) => {
                this.#menus[index].overlayMenu.classList.toggle('active');
                this.#menus[index].originalMenu.firstElementChild.replaceWith(this.#menus[index].clonedMenuContent);
            });
        }
    }
}
const mq = '( min-width: 1200px )';
new HamburgerThis(mq).initMenus();
class AccessThisTypography {
    // Props
    #id;
    #elements = null;
    #targetElements = null;

    #fontSizeMultiplier;
    #letterSpacing;
    #wordSpacing;
    #lineHeight;
    

    dataProps = null;
    constructor() {
        this.#id = 'acst-typography';
        this.dataProps = { 
            fontSize: 'font-size',
            letterSpacing: 'letter-spacing',
            wordSpacing: 'word-spacing', 
            lineHeight: 'line-height'
        };
        this.#fontSizeMultiplier = 1;
        this.#letterSpacing = this.#wordSpacing = 0;
        this.#lineHeight = 1.2;
        this.#elements = {
            container: document.getElementById(this.#id),
            fontSizeMultiplierRange: document.getElementById(this.#id + '-multiplier-range'),
            fontSizeMultiplierReset: document.getElementById(this.#id + '-multiplier-reset'),
            letterSpacingRange: document.getElementById(this.#id + '-letter-spacing-range'),
            letterSpacingReset: document.getElementById(this.#id + '-letter-spacing-reset'),
            wordSpacingRange: document.getElementById(this.#id + '-word-spacing-range'),
            wordSpacingReset: document.getElementById(this.#id + '-word-spacing-reset'),
            lineHeightRange: document.getElementById(this.#id + '-line-height-range'),
            lineHeightReset: document.getElementById(this.#id + '-line-height-reset')
        };
        this.#elements.container.addEventListener('input', this.#handleTypographyChange.bind(this));
        this.#elements.container.addEventListener('click', this.#handleTypographyClick.bind(this));
    }

    #handleTypographyChange( e ){
       
        if ( e.target.type === 'range' ){
        
            switch(e.target.id){
                case 'acst-typography-multiplier-range':
                    this.#fontSizeMultiplier = e.target.value;
                    break;
                case 'acst-typography-letter-spacing-range':
                    this.#letterSpacing = e.target.value;
                    break;
                case 'acst-typography-word-spacing-range':
                    this.#wordSpacing = e.target.value;
                    break;
                case 'acst-typography-line-height-range':
                    this.#lineHeight = e.target.value;
                    break;
                
            }
           
        }
        
         this.render();
    }
  
    #handleTypographyClick( e ){
        if ( e.target.tagName === 'BUTTON' ){
            switch(e.target.id){
                case 'acst-typography-multiplier-reset':
                    this.#fontSizeMultiplier = 1;
                    break;
                case 'acst-typography-letter-spacing-reset':
                    this.#letterSpacing = 0;
                    break;
                case 'acst-typography-word-spacing-reset':
                    this.#wordSpacing = 0;
                    break;
                case 'acst-typography-line-height-reset':
                    this.#lineHeight = 1.2;
                    break;
                case 'acst-typography-reset-all':
                    this.#fontSizeMultiplier = 1;
                    this.#letterSpacing = 0;
                    this.#wordSpacing = 0;
                    this.#lineHeight = 1.2;
                    break;
            }
        }
        this.render();
    }
    render() {
         if ( !this.#targetElements ){
            this.#targetElements = document.body.querySelectorAll('*:not(html):not(img):not(video):not(#access-this):not(#access-this *)');
            //this.#textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, legend, label');
        }
        this.#elements.fontSizeMultiplierRange.value = this.#fontSizeMultiplier;
        this.#elements.letterSpacingRange.value = this.#letterSpacing;
        this.#elements.wordSpacingRange.value = this.#wordSpacing;
        this.#elements.lineHeightRange.value = this.#lineHeight;

        this.#targetElements.forEach( element => {

            if ( !element.dataset.done ){
                this.initDataset( element );
            }
            
            this.applyTypography( element );
        });
    }

    initDataset( element ){
         element.dataset.done = true;
        for ( const key in this.dataProps ){
            if ( !element.dataset[key] ){
                element.dataset[key] = window.getComputedStyle(element)[key];
            }
        }
    }
    
    applyTypography( element ){
        
        for ( const key in  this.dataProps ){
            
            let originalValue = element.dataset[key];
            
            if ( originalValue === 'normal')
                originalValue = key === 'lineHeight' ? 1.2 : 0;
            
            else
                originalValue = parseFloat(originalValue);

            switch( key ){
                case 'fontSize':
                    element.style[key] =  parseFloat( originalValue * this.#fontSizeMultiplier )  + 'px';
                    this.#elements.fontSizeMultiplierRange.labels[0].innerText = 'Font Multiplier: x' + this.#fontSizeMultiplier;
                    break;
                case 'letterSpacing':
                    element.style[key] =   this.#letterSpacing + 'px';
                    this.#elements.letterSpacingRange.labels[0].innerText = 'Letter Spacing: ' + this.#letterSpacing + 'px';
                    break;
                case 'wordSpacing':
                    element.style[key] =  this.#wordSpacing  + 'px';
                    this.#elements.wordSpacingRange.labels[0].innerText = 'Word Spacing: ' + this.#wordSpacing + 'px';
                    break;
                case 'lineHeight':
                    element.style[key] =   this.#lineHeight;
                    this.#elements.lineHeightRange.labels[0].innerText = 'Line Height: ' + this.#lineHeight;
                    break;
                default:
                    break;
            }
            
        }
    }
}



class AccessThisFilter {
    // Props
    #filter;
    #enabled;
    #intensity;
    #originalIntensity;
    #elements = {};

    constructor(prefix, filter) {
        this.#filter = filter;
        this.#enabled = false;
        this.#intensity = this.#originalIntensity = 50; // Get from constant values

        this.#elements = {
            container: document.getElementById('acst-filter-blue'),
            checkbox: document.getElementById(prefix + '-checkbox'),
            labelRange: document.getElementById(prefix + '-label-range'),
            range: document.getElementById(prefix + '-range'),
            reset: document.getElementById(prefix + '-reset'),
            overlay: document.getElementById(prefix + '-overlay')
        };

        this.#elements.container.addEventListener('click', this.#handleFilterClick.bind(this));
        this.#elements.container.addEventListener('input', this.#handleFilterInput.bind(this));

        this.render();
    }

    #handleFilterClick(e) {
        if ( e.target.type === 'checkbox') {
            this.#enabled = !this.#enabled;
        }
        else if ( e.target.tagName === 'BUTTON' ){
            this.#intensity = this.#originalIntensity;
        }
        this.render();
    }

    #handleFilterInput(e) {
        if ( e.target.type === 'range') {
            this.#intensity = Number(this.#elements.range.value);
        }
        this.render();
    }
    
    render() {
        this.#elements.checkbox.checked = this.#enabled;
        this.#elements.range.disabled = !this.#enabled;
        
        this.#elements.labelRange.innerText = this.#intensity + '%';
        this.#elements.range.value = this.#intensity;
        this.#elements.overlay.classList.toggle('acst-overlay-active', this.#enabled);
        this.#elements.overlay.style.backgroundColor =
            'rgba(' + this.#filter + ',' + Number(this.#intensity / 100) + ')';
    }

    destroy() {
        this.#elements.container.removeEventListener('click', this.#handleFilterClick);
        this.#elements.container.removeEventListener('input', this.#handleFilterInput);
    }
}

class AccessThisContrast {
    // Props
    #id;
    #elements = null;
    #targetElements = null;
    #enabled;
    constructor() { 
        this.#id = 'acst-contrast';
        this.#enabled = false;
        this.#targetElements = document.querySelectorAll('body, body *:not(#access-this):not(#access-this *)');
        this.#elements = {
            container: document.getElementById(this.#id),
            button: document.getElementById(this.#id + '-toggle'),
        };
        this.#elements.container.addEventListener('click', this.#handleContrastClick.bind(this));
        this.render();
    }

    #handleContrastClick( e ){
       
        if ( e.target.tagName === 'BUTTON' ){
            this.#enabled = !this.#enabled;
        }
        this.render();
    }
    render() {
        this.#elements.button.innerText = this.#enabled ? 'Disattiva Contrasto' : 'Attiva Contrasto';
        this.#targetElements.forEach( element => {
            element.classList.toggle('acst-contrast', this.#enabled);
        });
    }
}

class AccessThisImage{

    #elements = null;
    #enabled;
    #targetElements = null;

    constructor() {
        this.#elements = {
            container: document.getElementById('acst-images'),
            button: document.getElementById('acst-images-toggle')
        };
        this.#enabled = false;
        this.#elements.container.addEventListener('click', this.#handleImageClick)
  
    }

    #handleImageClick = e => {
        if ( e.target.tagName === 'BUTTON' ){
            if ( !this.#targetElements )
                this.#targetElements = document.querySelectorAll('img, svg, picture, figure, video, *[background-image]');
            this.#enabled = !this.#enabled;
            this.render();
        }
    }

    render(){
        this.#targetElements.forEach( element => {
            element.style.visibility = this.#enabled ? 'hidden' : 'visible';
        });
    }
}
new AccessThisFilter('acst-filter-blue', '255, 184, 107');
new AccessThisTypography();
new AccessThisContrast();
new AccessThisImage();


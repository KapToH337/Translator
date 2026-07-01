import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  text: string = '';
  text1: string = '';
  translator: any = {
    'а': 'ᖾ',
    'б': 'ၼ',
    'в': 'ᓎ',
    'г': '⎎',
    'д': '凸',
    'е': '།',
    'ё': '།',
    'ж': '⁖',
    'з': '乡',
    'и': 'ᓠ',
    'й': '⍲',
    'к': '𐎢',
    'л': 'ᘛ',
    'м': 'ᨒ',
    'н': '╟',
    'о': '⛣',
    'п': 'Ϟ',
    'р': 'ᱤ',
    'с': 'ᙺ',
    'т': "ᖼ",
    'у': '⍡',
    'ф': 'ဏ',
    'х': 'ರ',
    'ц': 'ரி',
    'ч': 'ங்',
    'ш': '⍨',
    'щ': '⍨',
    'ы': 'ᓠ',
    'ь': '',
    'ъ': '',
    'э': '༎',
    'ю': '⏈',
    'я': '༼༽',
    ' ': ' '
  }

  untranslator: any = {
    'ᖾ': 'а',
    'ၼ': 'б',
    'ᓎ': 'в',
    '⎎': 'г',
    '凸': 'д',
    '།': 'е',
    '⁖': 'ж',
    '乡': 'з',
    'ᓠ': 'и',
    '⍲': 'й',
    '𐎢': 'к',
    'ᘛ': 'л',
    'ᨒ': 'м',
    '╟': 'н',
    '⛣': 'о',
    'Ϟ': 'п',
    'ᱤ': 'р',
    'ᙺ': 'с',
    'ᖼ': "т",
    '⍡': 'у',
    'ဏ': 'ф',
    'ರ': 'х',
    'ரி': 'ц',
    'ங்': 'ч',
    '⍨': 'ш',
    '༎': 'э',
    '⏈': 'ю',
    '༼༽': 'я',
    ' ': ' '
  }

  transcripts: any = {
    'ᖾ': 'та',
    'ၼ': 'ап',
    'ᓎ': 'фа',
    '⎎': 'кё',
    '凸': 'да',
    '།': 'ёо',
    '⁖': 'с',
    '乡': 'ла',
    'ᓠ': 'йи',
    '⍲': 'ай',
    '𐎢': 'ка',
    'ᘛ': 'ль',
    'ᨒ': 'ми',
    '╟': 'ин',
    '⛣': 'хро',
    'Ϟ': 'пи',
    'ᱤ': 'кх',
    'ᙺ': 'са',
    'ᖼ': "ти",
    '⍡': 'т',
    'ဏ': 'в',
    'ರ': 'оль',
    'ரி': 'ут',
    'ங்': 'уш',
    '⍨': 'ищ',
    '༎': 'э',
    '⏈': 'ю',
    '༼༽': 'иль',
    ' ': ' ',
    '': ''
  }
  title: any;

    translate(text: string): string {
      let word: string = '';

      for (let i = 0; i < text.length; i++) {
        let letter = text.split('')[i];

        if(!this.translator[letter.toLowerCase()] && this.translator[letter.toLowerCase()] !== '') {
          word = 'Error';
          i = text.length;
          return word;
        }

        word += this.translator[letter.toLowerCase()]
      }

      return word;
    }

    transcript(text: string): string {
      let word: string = '';

      if (text === 'Error') {
        return '';
      }

      for (let i = 0; i < text.length; i++) {
        if (!this.transcripts[text[i]]) {
          word += this.transcripts[text[i] + text[i+1]];
          i++;
        } else {
          word += this.transcripts[text[i]];
        }
      }

      return word;
    }

    untranslate(text1: string) {
      let word: string = '';

      for(let i = 0; i < text1.length; i++) {
        let letter = text1.split('')[i];

        if(!this.untranslator[letter] && !this.untranslator[letter + text1.split('')[i + 1]] && this.untranslator[letter] !== '') {
          word = 'Error';
          i = text1.length;
          return word;
        }

        if (!!this.untranslator[letter + text1.split('')[i + 1]]) {
          word += this.untranslator[letter + text1.split('')[i + 1]]
          i++;
        } else {
          word += this.untranslator[letter];
        };
      }

      return word;
    }
}

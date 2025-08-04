import _ from 'lodash';
import axios from 'axios';

console.log(_.camelCase('Welcome Cezanne!!'));

async function postData() {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts');
  console.log('data : ', data);
}

postData();

document.addEventListener('DOMContentLoaded', () => {
  const imgBox = document.querySelector('.imgBox');

  imgBox.style.backgroundImage = 'url(./images/logo.png)';
});

async function test() {
  // 성공 이라고 가정
  const promise = Promise.resolve(1234567);

  console.log('promise : ', await promise);
}

test();
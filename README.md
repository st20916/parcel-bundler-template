# 2025.08.01
# 개발 환경
* Web이 읽을 수 있는 언어로 Compiling / 환경을 만들어줌.
	- Web 언어 : HTML, CSS, JS

* 필요할 때만 사용

* bundler
	1. 특징
		- 모든 걸 자동화
		- 사용자가 직접 환경을 생성하지 않아도 자동 생성
		- 사용 프로젝트 규모는 소 ~ 중
	2. 단점
		- 사용자가 직접 환경 구성하기엔 제약

* Webpack
	1. 특징
		- 모든 게 수동
		- 사용자가 직접 환경 구성
		- 사용 프로젝트 규모는 중 ~ 대
		- React.js, Vue.js에서 흔히 사용하는 개발 환경
	2. 단점
		- 일일히 설정하기 어려움


## 모듈화
```js
<script type="module" src="./src/main.js">

import data from './data.json'
```
* 위 방식대로 해서 개발 환경 없이 사용할 경우, 에러
	- CORS 에러


## devDependencies
* 개발 의존성
	- 개발 시에만 필요한 의존성
	- 동작과는 무관
	- 컴파일링 시, 제외되는 항목들
	- 개발이 끝나면 사용되지 않는 항목들

* 종류
	- parcel-bundler
	- scss


## Dependencies
* 항상 필요한 의존성
	- 동작과 관련

* 종류
	- axios


## 알아둘 점
* favicon 은 root 에 있으면 자동으로 불러 옴.
	- favicon 은 정적 파일
	- 수동으로 복사

* javascript 에서 불러 온 파일은 dist 폴더에 자동 복사 불가
	- 즉, 수동으로 복사
	- `parcel-plugin-static-files-copy` 설치하면 자동 복사 가능
```
npm install -D parcel-plugin-static-files-copy
```

* html, css 에서 이미지 사용 시, dist 폴더로 자동 복사

* `자동 복사`는 즉, build 시 자동으로 


## PostCSS
* 조금 더 css 를 간편하게 사용하기 위해


## AutoPrefixer
* vendor prefixer(접두어)
	- `-webkit-`
		- webkit 기반
		- chrome, safari, edge
	- `-ms-`
		- 현재는 없음
		- explorer
	- `-moz-`
		- Firefox
	- `-o-`
		- Opera

---

# 2025.08.04
## Auto Prefixer
* 개발 환경을 통해 자동으로 설정 가능

* PostCSS 버전과 호환돼야 함
	- postcss 8
	- autoprefixer 9
	- `npm i -D autoprefixer@9`

```json
{
	"...": { "... " },
	"browserslist": [
		"> 1%",
		"last 2 versions"
	]
}

// package.json 내 위 내용 추가
```

* 반드시, root 에 `.postcssrc.js` 추가
	- Common JS 방식

```js
const autoprefixer = require('autoprefixer');

// 해당, 모듈을 사용 가능하게끔 밖으로 export
module.exports = {
	plugins: [
		autoprefixer
	]
}
```

* esm ? Common JS ?

```js
// Common JS -> Node.js
const axios = require('axios');

// ESM
import axios from 'axios';
```


## Babel
* 최신 버전의 Javascript 문법을 읽기 쉽게 해당, 이전 버전을 자동으로 Migration

* `npm i -D @babel/core @babel/preset-env @babel/plugin-transform-runtime`

* root 에 `.babelrc.js` 추가

```js
module.exports = {
	presets: ['@babel/preset-env'],
	plugins: [
		['@babel/plugin-transform-runtime']
	]
}
```


## 정리
* `정적 파일 복사`
	- parcel-plugin-static-files-copy

	```
	npm install -D parcel-plugin-static-files-copy
	```

* `Auto Prefixer`
	- .postcssrc.js 생성
	
	```
	npm i -D postcss autoprefixer@9
	```

* `Babel`
	- .babelrs.js 생성
	
	```
	npm i -D @babel/core @babel/preset-env @babel/plugin-transform-runtime
	```


## UI/UX
* UI (User Interface)
	- 사용자와 시스템 간 인터페이스

* UX (User eXperience)
	- 사용자의 경험을 바탕으로
	- 종류
		- CLI (Command Line Interface)
		- GUI (Graphic User Interface)
		- NUI (Nature User Interface)
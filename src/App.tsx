import { useRef, useState } from 'react'
import './App.css'

const AUTO_COMPLETE_LIST = [
  "Apple",
  "Banana",
  "Come on",
  "Drive",
  "Eat",
  "Fooooood",
  "Great",
  "House",
  "I love you",
  'Junior',
  "K-pop"
];

function App() {
  const [autoCompleteKeywords, setAutoCompleteKeywords] = useState(AUTO_COMPLETE_LIST);
  const [searchKeyword, setSearchKeyword] =  useState('');
  const clearTimeId = useRef(null);


  const onChangeHandler = keyword => {
    if (clearTimeId.current) {
      clearTimeId.current = null;
      return;
    }
    clearTimeId.current = setTimeout(() => {
      setSearchKeyword(keyword)
    }, 300);
  }
  const onEnterHandler = keyword => {
  if (!keyword) {
    alert('키워드를 입력해주세요!');
    return;
  }
    setAutoCompleteKeywords(keywords => [...keywords, keyword])
    alert(`${keyword}가 추가되었습니다`);
  }

  return (
    <div>
      <input
        value={searchKeyword}
        onChange={(e) => onChangeHandler(e.target.value)}
        onKeyDown={(e) => e.code === 'Enter' && onEnterHandler(e.target.value)}
        placeholder="검색어를 입력하세요"
      />

      <ul>
        {searchKeyword && 
          autoCompleteKeywords
            .filter(keyword => keyword.toLowerCase().includes(searchKeyword.toLowerCase()))
            .map(keyword =>  {
              const startIndex = keyword.toLowerCase().indexOf(searchKeyword.toLowerCase());
              const beforeText = keyword.slice(0, startIndex);
              const matchedText = keyword.slice(
                startIndex,
                startIndex + searchKeyword.length
              );
              const afterText = keyword.slice(startIndex + searchKeyword.length)
              return <li>{beforeText}<mark>{matchedText}</mark>{afterText}</li>
          })
        }        
      </ul>

      <div>
        <span>
          <strong>[키워드리스트]</strong>
        </span>
        {autoCompleteKeywords.map(keyword => <span>{keyword}</span>)}
      </div>
    </div>
  );
}

export default App

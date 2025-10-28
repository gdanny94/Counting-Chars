function count(string) {
  //given a string
  //count all occuring chars in string return obj
  //aba = {'a':2, 'b':1}
  // we have to iterate through each char
  //ID if char has been repeated if so ++
  let chars = {};
  string.split('').forEach(function(x) {
   chars[x] ? chars[x]++ : chars[x] = 1
    

  })
  
  return chars
}

console.log(count('a'))
console.log(count('ab'))
console.log(count('abcb'))

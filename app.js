/***************************************************

    Theory 1: getter/setter
                We can define our own behaviour for getting and setting
                fields in a class by using the `get` and `set` keywords.

                This allows us to, among other things, constrain or validate
                any values that the consumer is setting for a certain field,
                return a certain value for a field based on conditions, make
                private fields / members available (with or without restrictions)
                or even provide a read-only or write only field for the consumer.

                *Consumer* – In this context, a consumer is any file, function, class, etc.
                which use or "consume" the class or any instances of the class.

 **************************************************/

class GetterSetterExample {
  #privateNum = null;

  /** Exposing a private field */
  get someNumber() {
    // Check if the value has been touched
    if (this.#privateNum === null) {
      throw Error("Value has not been set!");
    }

    return this.#privateNum;
  }

  /** Setting a private field, with condition */
  set someNumber(value) {
    // We add a condition that we can only
    // set the value if it is a positive number
    if (value <= 0) {
      throw Error("Value must be a positive number!");
    }

    this.#privateNum = value;
  }
}

/* Remove comment-tags in order to see it in action */

// console.log(`========================================================`);
// const getterSetterExample = new GetterSetterExample();
// console.log(`getterSetterExample.someNumber === "${getterSetterExample.someNumber}"`);
// getterSetterExample.someNumber = 42; // Valid
// console.log(`getterSetterExample.someNumber === "${getterSetterExample.someNumber}"`);
// getterSetterExample.someNumber = -1; // Invalid
// console.log(`========================================================`);

/***************************************************

    Task 6: Create a class which uses a getter and a setter
                Create a class called `Person` with a private field `#name`.
                Use a getter to access the name and a setter to modify it.
                The setter should enforce that:
                  - The name is always capitalized
                  - The length of the name is at least 4 characters and 1 whitespace character
                  - Only contains characters A-Z, a-z, -, and whitespace

 **************************************************/

// Your solution goes here
class Person {
  #name = null;

  get name() {
    if (this.#name === null)
      throw Error("No name has been set - Please set a name first.");

    return this.#name;
  }

  set name(str) {
    // Possibly not the best regex.
    // Doesn't need a check for the number of characters, as it requires at least one Capitalized letter in both First and Last name.
    // It will also check that there is at least 1 letter after those capitalized letters, or a -. And at least 1 white space between the two groups.
    // const regexName = /((^[A-Z]{1})([a-z\-]+))(\s+)(([A-Z]{1})([a-z\-]+))$/g;  Original regex
    // Doesn't support middle names. Could be improved with optional middle name of course.
    const regexName = /^((\p{Lu})([\p{Ll}\-]+))\s+((\p{Lu})([\p{Ll}\-]+))$/gu;
    const replacePattern = `$1 $4`;

    if (!str.match(regexName)) {
      throw Error(
        `Invalid Name.\nThe name needs to be Capitalized, both first and last name.\nName can only contain the characters A-Z, a-z, - or spaces. No digits or special characters.\n`
      );
    }

    const result = str.replace(regexName, replacePattern);
    // const result = str.replace(regexLowerCase, capitalizeReplacement);

    this.#name = result;
  }
}

const testPerson = new Person();

console.log((testPerson.name = "Tæst             Næme"));
console.log(testPerson.name);

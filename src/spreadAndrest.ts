// Spread operator


// using Array

const friends = ["Piash", "Miad"];

const schoolFriends = ["Roni", "Manik"];

const collageFriends = ["Sabbir", "Sifat", "Rakib"];

const universityFriends = ["Alex", "Methon", "Ariyan"];

friends.push(...universityFriends);
friends.push(...collageFriends);
friends.push(...schoolFriends);

console.log(friends);


// using Object

const user = { name: "Ratul", phoneNo: "01625637849" };

const otherInfo = { hobby: "Traveling", favoriteColor: "Black" };

const userInfo = { ...user, ...otherInfo };

console.log(userInfo);



// Rest operator


const sendInvite = (...friends: string[]) => {
    friends.forEach((friend: string) => console.log(`Send Invitation to ${friend}`));
}

sendInvite("Piash", "Miad", "Methon", "Alex");

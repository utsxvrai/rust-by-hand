impl Solution {
    pub fn maximum_wealth(accounts: Vec<Vec<i32>>) -> i32 {

        let mut ans = 0;


        for v in &accounts {
            let mut temp = v.iter().sum();
            ans = ans.max(temp);


        }
        ans

    }
}

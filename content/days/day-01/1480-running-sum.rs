impl Solution {
    pub fn running_sum(nums: Vec<i32>) -> Vec<i32> {
        let mut v : Vec<i32> = Vec::new();
        let mut k  = nums[0];
        v.push(k);
        for i in 1..nums.len() {
            k += nums[i];
            v.push(k);
        }
        v

    }
}

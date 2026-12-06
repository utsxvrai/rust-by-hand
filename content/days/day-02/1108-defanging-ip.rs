impl Solution {
    pub fn defang_i_paddr(address: String) -> String {
        let mut s = String::new();


        for st in address.chars() {
            if st  == '.' {
                s.push_str("[.]");
            }
            else {
                s.push(st);
            }
        }
        return s
    }
}

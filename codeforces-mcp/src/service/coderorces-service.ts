/**
 * Base interface for LeetCode API service implementations.
 * Uses the official codeforces api available on 
 * @link https://codeforces.com/blog/entry/12520
 * For Community Use
 */
export default interface CodeforcesBaseService {
    /**
     * Retrieves user's profiles information 
     * 
     * @params handle - The codeforces username
     * @returns promise resolving to user profile data
     */
    fetchUserProfile(handle:string):Promise<any>

}
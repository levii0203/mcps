import axios from "axios"
import type  CodeforcesBaseService  from "./coderorces-service.js";
import * as CODEFORCES_API from "../api/codeforces-api.json" with { type: 'json' };

/**
 * @interface CodeforcesBaseService
 */
export default class CodeforcesService implements CodeforcesBaseService {
    private readonly codeForcesApi:any

    constructor(){
        // codeforces api 
        this.codeForcesApi = CODEFORCES_API
    }

    public async fetchUserProfile(handle:string){
        try {
            const data = await axios.get(`${this.codeForcesApi.USER_INFO_URI}/${handle}`)
            .then(()=>{console.log(data)})
            return data
        }
        catch(error) {
            const errorMsg = error instanceof Error ? error.message : String(error)
            return {
                error: errorMsg
            }
        }
    }
}
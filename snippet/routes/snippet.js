import express from "express"
import { createSnippet, getSnippets } from "../controller/snippet.js"

const router = express.Router()

router.route("/").post(createSnippet)
router.route("/").get(getSnippets) 


export default router;
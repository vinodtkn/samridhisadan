# Send website enquiries straight to your Gmail (Google Apps Script)

Use the Google account that owns samridhisadanstays@gmail.com.

1. Go to https://script.google.com and click New project.
2. Delete the sample code, paste in everything from Code.gs, then click Save. Name it "Samridhi Sadan enquiries".
3. Click Deploy > New deployment. Click the gear and choose Web app.
   - Execute as: Me
   - Who has access: Anyone
4. Click Deploy. When Google asks, click Authorize access, choose your account, and allow it to send email on your behalf.
   (If you see "Google hasn't verified this app", click Advanced > Go to Samridhi Sadan enquiries. It is your own script.)
5. Copy the Web app URL. It ends in /exec.
6. Open that URL in a browser. You should see {"ok":true,...}.
7. Send the URL to Claude, or paste it into index.html where it says
   const MAIL={endpoint:'', type:'gas'}  ->  const MAIL={endpoint:'YOUR_URL_HERE', type:'gas'}

If you change Code.gs later, use Deploy > Manage deployments > Edit > New version, so the same URL keeps working.
Free Gmail accounts can send about 100 emails a day from Apps Script, which is plenty for enquiries.

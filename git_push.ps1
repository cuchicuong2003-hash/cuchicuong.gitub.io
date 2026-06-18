$git = "C:\Program Files\Microsoft Visual Studio\2022\Community\Common7\IDE\CommonExtensions\Microsoft\TeamFoundation\Team Explorer\Git\cmd\git.exe"
& $git init
& $git config user.name "cuchicuong2003-hash"
& $git config user.email "cuchicuong2003-hash@users.noreply.github.com"
& $git add .
& $git commit -m "Initial commit with bilingual support and assets"
& $git branch -M main
& $git remote add origin https://github.com/cuchicuong2003-hash/cuchicuong.gitub.io.git
& $git push -u origin main

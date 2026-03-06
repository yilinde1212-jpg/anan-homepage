# 用 Railway 部署宝宝主页（一步步跟着做）

按下面顺序做，做完就能得到一个公网链接，发给家人就能访问。

---

## 第一部分：把代码放到 GitHub

### 1. 注册 / 登录 GitHub

- 打开：https://github.com  
- 没有账号就点 **Sign up** 注册，有就 **Sign in** 登录。

### 2. 新建一个仓库（Repository）

- 登录后，右上角头像左边有个 **+**，点一下选 **New repository**。  
- **Repository name** 填：`baby-homepage`（或你喜欢的英文名，不要空格）。  
- **Public** 选上。  
- 下面 **不要**勾选 "Add a README file"。  
- 点绿色按钮 **Create repository**。  
- 创建好后，页面上会有一个地址，类似：`https://github.com/你的用户名/baby-homepage`，记住**你的用户名**和**仓库名**（例如 `baby-homepage`）。

### 3. 在 Cursor 里用终端把项目推上去

- 在 Cursor 里打开项目文件夹「宝宝主页-Cursor」。  
- 菜单栏 **Terminal** → **New Terminal**（或按 **Ctrl + `**）打开终端。  
- 在终端里**一行一行**执行下面的命令（复制一行，粘贴到终端，按回车，再复制下一行）。

**第一行**（已经在该文件夹可省略，否则执行一次）：

```bash
cd /Users/merlin/dyyproject/宝宝主页-Cursor
```

**后面几行**：把下面里的 `你的用户名` 和 `baby-homepage` 换成你在第 2 步里的**真实用户名**和**仓库名**。

```bash
git init
git add .
git commit -m "宝宝主页"
git branch -M main
git remote add origin https://github.com/你的用户名/baby-homepage.git
git push -u origin main
```

- 如果第一次用 Git，可能会提示你设置名字和邮箱，按提示再执行两行类似：  
  `git config --global user.email "你的邮箱"`  
  `git config --global user.name "你的名字"`  
  然后再从 `git add .` 开始重新执行一遍。  
- 执行 `git push` 时可能会跳出浏览器让你登录 GitHub，或让你输入 **用户名** 和 **密码**。  
  - 密码处要填的是 **Personal Access Token**，不是登录密码。  
  - 获取方式：GitHub 网页 → 右上角头像 → **Settings** → 左侧最下面 **Developer settings** → **Personal access tokens** → **Tokens (classic)** → **Generate new token**，勾选 **repo**，生成后复制那一串字符，粘贴到终端「密码」处。

推送成功后，在浏览器里打开你的仓库页面，应该能看到项目里的文件（如 `server.js`、`public` 等）。

---

## 第二部分：在 Railway 部署

### 4. 用 GitHub 登录 Railway

- 打开：https://railway.app  
- 点 **Login**，选 **Login with GitHub**，按提示授权。

### 5. 从 GitHub 仓库创建项目

- 登录后点 **New Project**。  
- 选 **Deploy from GitHub repo**（从 GitHub 仓库部署）。  
- 若提示要授权 Railway 访问 GitHub，点 **Configure GitHub App**，勾选你的账号或只勾选 `baby-homepage` 那个仓库，然后 **Install**。  
- 回到 Railway，在列表里选中 **baby-homepage**（或你起的仓库名），点一下。  
- Railway 会自动开始构建、部署，等一两分钟，直到界面显示为运行中（没有报错）。

### 6. 拿到公网链接

- 在项目里点进你的服务（一个方块/卡片）。  
- 点 **Settings**，找到 **Networking** 或 **Domains**。  
- 点 **Generate Domain**（或 **Add domain**），会生成一个地址，形如：  
  `https://baby-homepage-production-xxxx.up.railway.app`  
- 复制这个链接，在浏览器新标签页打开，就能看到宝宝主页。  
- 此时已经可以公网访问，但**还没做持久化**，下一步做了以后，你添加的军规、碎碎念重启也不会丢。

### 7. 添加持久化存储（重要：否则重启后数据会丢）

- 还是在当前服务里，左侧或上方找 **Volumes**（卷/存储）。  
- 点 **Add Volume** 或 **Create Volume**。  
- **Mount Path**（挂载路径）填：`/data`  
- 确认创建。  
- 再找到 **Variables**（变量），点 **Add Variable** 或 **New Variable**：  
  - **Variable name** 填：`DATA_DIR`  
  - **Value** 填：`/data`  
- 保存。Railway 会自动重新部署一次。  
- 等重新部署完成（一两分钟），再打开你的公网链接，之后你在网页上添加/修改的内容都会持久保存。

---

## 完成之后

- **公网链接**：就是第 6 步生成的那个 `https://xxx.up.railway.app`，可以发给家人，他们用手机或电脑浏览器打开就能访问。  
- **修改内容**：和本地一样，在网页上改宝宝信息、添加育儿军规和爱的碎碎念即可，都会保存。  
- **以后改代码**：在 Cursor 里改完项目后，终端执行：  
  `git add .`  
  `git commit -m "更新说明"`  
  `git push`  
  Railway 会自动重新部署，网页上已保存的数据不会丢（因为已经放在 Volume 里）。

---

## 常见问题

- **找不到 Volumes？** 在服务（Service）页面左侧菜单或 **Settings** 里多找一下，不同界面可能写做 Volumes / Storage。  
- **打开链接显示 502 / 打不开？** 等部署完全跑完（约 2～3 分钟），再刷新；若仍不行，看 Railway 该服务的 **Deployments** 里是否有报错。  
- **推送代码时提示被拒绝？** 检查 `git remote add origin` 的地址是否和你 GitHub 仓库地址一致，用户名、仓库名是否写对。

按这份清单做到第 7 步做完，就是用 Railway 部署好了；之后可以一直用那个链接访问和修改内容。

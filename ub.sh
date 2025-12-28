git remote add base https://gitlab.com/hossein197176/nuxt-3-base.git
git fetch base
git checkout develop
git pull
git merge base/master --allow-unrelated-histories

# CAUTION: This will overwrite all changes in your current branch
# git checkout --ours .
# git checkout --theirs .

git remote remove base

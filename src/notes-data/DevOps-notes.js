const isHighlighted = 'java-practice'
const Links1 = 'java-notes'
const Links2 = 'spring-boot-notes'
const Links3 = 'java-practice'
const Links4 = 'vue3-projects'

export const DevOpsData = {
    DevOpsNotes: [
        {
            id: 1,
            section: "Git & Version Control",
            title: "Git",
            note: [
                {
                    interview: `<b>Interview Q: What is Git, and how does it support a team?</b><br>
Git is a distributed version-control system. Each developer has a local repository, can create a branch to work independently, and can share reviewed commits through a remote such as GitHub. A typical team flow is: branch, commit, push, open a pull request, run automated checks, review, and merge.`,
                    definition:`<b>Git</b> is a distributed version-control system that records project changes as commits. Branches provide independent lines of work; remotes such as <b>origin</b> synchronize commits between local repositories and a shared hosting service.`,
                    text1: `You should know:

                    Branching strategies (feature, develop, release, main)
                    Merge vs Rebase
                    Resolving conflicts
                    Cherry-pick
                    Stash
                    Pull Requests
                    GitHub Actions basics`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "git log",
            note: [
                {
                    text1: ``,
                    code1: `
            # One commit per line
            git log --oneline

            # Show the last 5 commits
            git log -5

            # Show commits with a graph of branches
            git log --graph --oneline --all

            # Show files changed in each commit
            git log --stat

            # Show the actual code changes
            git log -p

            # Show commits by a specific author
            git log --author="Alice"

            # Show commits affecting a specific file
            git log -- path/to/file

            # Show commits since a date
            git log --since="2 weeks ago"

            # Show commits between two branches/commits
            git log main..feature

`
                }
            ]
        },
        {
            id: 1,
            title: "Git branching and collaboration",
            note: [
                {
                    interview: `<b>Interview Q: Merge vs rebase?</b><br>
Merge combines histories and normally creates a merge commit; it is appropriate for shared history. Rebase replays commits on a new base to make a linear history; use it for your own unpublished feature branch, not commits teammates may already have based work on.
<br><b>Interview Q: How do you resolve a conflict?</b><br>
Inspect the conflict markers, edit the file to the intended result, run tests, stage the resolved file, then continue the merge or rebase. Do not select one side blindly.`,
                    definition: `<b>Branching</b> isolates a set of changes from the stable branch. A <b>pull request (PR)</b> is a hosted review of those changes before integration. <b>Continuous integration (CI)</b> runs repeatable checks, such as compilation and tests, on proposed changes.`,
                    text1: `<b>Practical team workflow</b>
1. Start from an up-to-date main branch and create a small feature branch.
2. Commit focused changes with descriptive messages; do not commit generated files, local configuration, or secrets.
3. Fetch updates from the remote. Rebase your unpublished branch onto the updated base when your team prefers linear history, or merge the base branch if that is the team convention.
4. If a conflict occurs, inspect both versions, edit the result, run the relevant tests, stage the resolved files, and continue.
5. Push the branch and open a PR. Let CI run, address review feedback, then merge using the team's chosen policy.

Use cherry-pick when one specific commit is needed on another branch; use stash only as a temporary local shelf. Avoid rewriting shared history. If a force push is explicitly needed for your own rebased branch, prefer <b>--force-with-lease</b> and coordinate with collaborators.

<b>GitHub Actions example</b>
The workflow below runs on pull requests and pushes to main. It checks out the project, selects Java 21, and runs the Maven wrapper tests. The wrapper keeps the Maven version consistent across developers and CI.`,
                    code1: `# Local feature-branch workflow
git switch main
git pull --ff-only origin main
git switch -c feature/health-endpoint

# Make and verify your changes, then commit them
git status
git add src
git commit -m "Add application health endpoint"

# Bring your private branch up to date and publish it
git fetch origin
git rebase origin/main
git push -u origin feature/health-endpoint

# .github/workflows/ci.yml
name: Java CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '21'
          cache: maven
      - name: Run tests
        run: ./mvnw --batch-mode clean verify`
                }
            ]
        },
        {
            id: 1,
            title: "origin/main and origin/HEAD",
            note: [
                {
                    text1: `<b>1. origin/main</b> refers to the main branch on the remote repository named "origin". It is a reference to the state of the main branch on the remote server.
                    <b>origin</b> = the remote repository (usually GitHub, GitLab, Bitbucket, etc.)
                    <b>main</b> = the branch on that remote repository

                    <b>What it is</b>: A local pointer that remembers the last known state of the main branch on the remote server (origin).
<b>How it updates</b>: It is updated only when you run commands that communicate with the server, such as git fetch or git pull.
<b>Purpose</b>: It allows you to see the history of the remote branch without needing to be connected to the internet. When you run git status, Git compares your local main to origin/main to tell you if you are "ahead," "behind," or "diverged."

        <b>2. origin/HEAD</b> is a symbolic reference that points to the default branch of the remote repository named "origin". It usually points to the main branch, but it can point to any branch that is set as the default on the remote.
        <b>origin</b> = the remote repository (usually GitHub, GitLab, Bitbucket, etc.)
        <b>HEAD</b> = 

This is a symbolic reference (a pointer to a pointer).
    <b>What it is</b>: It points to the default branch that the remote server is configured to use.
    <b>How it works</b>: Think of it as a bookmark that the server keeps. If your remote server has set main as the default branch (the one that opens when you visit the repository URL), then origin/HEAD points to origin/main.
    <b>Purpose</b>: It tells your local Git client which branch is considered the "primary" or "default" branch on the server, even if the repository has many other branches.


    <b>origin/main</b> → remote main branch
    <b>origin/develop</b> → remote develop branch
    <b>origin/feature/login</b> → remote feature branch
    <b>origin/HEAD</b> → points to whichever branch is the default (currently main)

In a typical setup:
->     <b>origin/HEAD</b> points to <b>origin/main.</b>
-> <b>origin/main</b> points to a specific commit hash (e.g., a1b2c3d) on the server.


origin/HEAD -> origin/main
This means:
The default branch of the remote repository is main.
Think of it as a pointer.
origin/HEAD
      |
      v
origin/main
`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "git restore",
            note: [
                {
                    text1: `Introduced in Git 2.23, git restore is a command designed to simplify the process of discarding changes in your working directory or moving files between the staging area and the working directory. It is intended to be a more intuitive alternative to the older, overloaded git checkout command.
                    
                    Key Use Cases

    <b>Discarding local changes</b>: If you have modified a file in your working directory but haven't staged it yet, and you want to revert it to the version in the last commit:
    Bash
git restore &lt;file_name&gt;

<b>Unstaging a file</b>: If you have added a file to the staging area (git add) but want to remove it from staging while keeping your changes in the file:
Bash
git restore --staged &lt;file_name&gt;

<b>Restoring to a specific commit</b>: You can revert a file to its state as it existed in a specific commit:
Bash
git restore --source <commit_hash> &lt;file_name&gt;

<b>Why use git restore over git checkout?</b>
Historically, <b>git checkout</b> was used for two very different tasks: switching branches and discarding changes. This often led to confusion. <b>git restore</b> (along with <b>git switch</b>) splits these responsibilities, making it safer and clearer to perform file-level operations without accidentally switching your entire project to a different branch.

<b>Example Workflow</b>
git status
modified: App.java
modified: Utils.java

Discard changes to one file:
git restore App.java

Discard all changes:
git restore .

<b>Be Careful ⚠️</b>
git restore permanently discards uncommitted changes. Once restored, those changes cannot be recovered unless they were committed or saved elsewhere.

<b>git restore over git checkout</b>
they are <b>similar in this specific use case</b>, but they are not the same command overall.
<b>git checkout .</b>	Restore all modified tracked files (older syntax)
-> Restores all tracked files in the current directory and its subdirectories.
-> Discards uncommitted changes in the working directory.
-> This is the older syntax.
<b>git restore .</b>	Restore all modified tracked files (recommended)
-> Also restores all tracked files in the working directory.
-> Discards uncommitted changes.
-> This is the newer, recommended syntax (introduced in Git 2.23).


<b>git switch</b>: Used specifically for changing branches.
<b>git restore</b>: Used specifically for changing the state of files.

<b>Old command : </b>	
git checkout feature-1	
git checkout -b feature-1	
git checkout -- App.java	
git checkout .	

<b>Recommended command</b>
git switch feature-1
git switch -c feature-1
git restore App.java
git restore .

`,
                    code1: `# Restore one file
git restore file.txt

# Restore all files
git restore .

# Unstage one file
git restore --staged file.txt

# Unstage everything
git restore --staged .

# Restore from another commit
git restore --source=&lt;commit&gt; file.txt

# Restore staged and working tree
git restore --staged .
git restore .`
                }
            ]
        },
        {
            id: 1,
            title: "Merge vs Rebase",
            note: [
                {
                    text1: `<b>1. git merge</b>
    <b>What it is</b>: A non-destructive way to integrate changes. It takes the contents of a source branch and combines them with the target branch.
    <b>How it works</b>: It creates a brand-new "merge commit" on the target branch that has two parent commits (representing the meeting point of both branches).
    <b>Pros</b>: Preserves the exact historical timeline and context of when branches diverged and came back together.
    <b>Cons</b>: If you have many developers working concurrently, your project history can become cluttered with numerous merge commits.

    <b>2. git rebase</b>
    <b>What it is</b>: A linear history rewriting tool. It takes your feature branch commits and "re-plants" them on top of the tip of another branch (like main).
    <b>How it works</b>: Instead of creating a merge commit, Git rewrites the commit history by generating brand-new commit hashes for your changes as if you had started your work from the latest version of the target branch.
    <b>Pros</b>: Results in a clean, strictly linear project history that is much easier to read through tools like git log.
    <b>Cons</b>: Rewrites history. You should never rebase commits that have already been pushed to a shared remote repository, as it forces other collaborators to deal with broken or mismatched history.
    
    <b>Merge</b> combines two branches by creating a new merge commit, preserving the original branch history.
<b>Rebase</b> moves a branch to a new base by replaying its commits on top of another branch, creating a cleaner, linear history but rewriting commit hashes.
Use <b>merge</b> for shared branches and rebase for cleaning up your own feature branch before integration.

    <b>git merge</b> and <b>git rebase</b> are both used to integrate changes from one branch into another, but they do so in fundamentally different ways. The choice between them often depends on your team's workflow preferences and the importance of maintaining a clean commit history versus preserving the exact historical context of changes.
    
    <b>Visual Example</b>
Suppose your Git history looks like this:
main
A --- B --- C
        &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;    \\
feature       D --- E


main has commits: A → B → C
feature has commits: D → E

Now, someone adds two commits to main:
main
A --- B --- C --- F --- G
        &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;    \\  
feature     &nbsp; &nbsp; &nbsp; &nbsp;  D --- E

You want to bring the latest changes from <b>main</b> into <b>feature</b>.

<b>Option 1: Merge</b>
git checkout feature
git merge main

Git creates a <b>new merge commit</b>.
A --- B --- C --- F --- G
            &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; \\     &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;     \\
            &nbsp; &nbsp; &nbsp; &nbsp;  &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; D --- E ---- M
D and E stay exactly as they were.
Git adds a merge commit M.
History shows the actual branching and merging.
<b>Advantages</b>
-> Safe (doesn't rewrite history).
-> Preserves the real development history.
-> Good for shared/public branches.
<b>Disadvantages</b>
-> Creates extra merge commits.
-> History can become cluttered.

<b>Option 2: Rebase</b>
git checkout feature
git rebase main

Git does <b>not</b> create a merge commit.
<b>Instead it:</b>
Temporarily removes D and E.
Moves feature to G.
Replays D and E on top of G.
A --- B --- C --- F --- G --- D' --- E'

<b>Notice:</b>
D becomes D'
E becomes E'

These are <b>new commits</b> with new commit hashes.
History becomes linear.

<b>What Actually Happens During Rebase</b>
Original:
A --- B --- C
            &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; \\
            &nbsp; &nbsp; &nbsp; &nbsp;  &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; D --- E

Main moves ahead:
A --- B --- C --- F --- G
            &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;  \\    
            &nbsp; &nbsp; &nbsp; &nbsp;  &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; D --- E

After rebase:
A --- B --- C --- F --- G --- D' --- E' 
Git literally copies your commits and reapplies them.


<b>Which One is Better?</b>
Use Merge
Shared branches
Team collaboration
<b>main</b>
<b>develop</b>
Release branches

Example:
feature  ---> develop
develop  ---> main
Merge is usually preferred.

<b>Use Rebase</b>
Updating your own feature branch with the latest main
Before creating a Pull Request
Keeping history clean

Example:
git checkout feature
git fetch origin
git rebase origin/main

<b>Rule You Should Remember</b>
Never rebase public/shared branches.
If others have already pulled the branch, rebasing changes commit history and can cause problems for collaborators.


`,
                    code1: `// ------------ Real-Time Team Workflow -------------
// Suppose:
main
// Create feature:
git checkout -b feature/login

// You make commits:
login-1
login-2

// Meanwhile:
main
// gets new commits:
payment
notification

// Before raising a PR:
git fetch origin
git rebase origin/main

// Resolve conflicts if needed:
git add .
git rebase --continue

// Push the rebased branch:
git push --force-with-lease

// Then create the Pull Request.
`
                }
            ]
        },
        {
            id: 1,
            title: "cherry-pick",
            note: [
                {
                    text1: `git cherry-pick is a powerful Git command that allows you to take a specific commit from one branch and apply (or "copy") it onto your current working branch. Instead of merging an entire branch with all of its accumulated changes, cherry-picking lets you hand-pick a single commit or a specific range of commits.
                    
                    git cherry-pick is used to <b>copy a specific commit (or commits) from one branch and apply it to another branch</b> without merging the entire branch.
                    
                    <b>How It Works</b>             
    <b>Identify the Commit</b>: You find the hash of the specific commit you want to copy (using git log).
    <b>Switch to Target Branch</b>: Ensure you are checked out on the branch where you want to apply the change.
    <b>Run the Command</b>: Execute git cherry-pick &lt;commit-hash&gt;.

                    <b>When to use cherry-pick</b>
Suppose you have:
main
feature/login

You made three commits in <b>feature/login</b>:
A -- B -- C
But only commit <b>B</b> contains a bug fix that you need in <b>main</b>.
Instead of merging the whole branch, you can cherry-pick commit <b>B</b>.


<b>Example</b>
<b>Step 1: Find the commit hash</b>
git log --oneline

<b>Output</b>:
a1b2c3d Add login page
d4e5f6g Fix login validation
h7i8j9k Improve UI

Suppose you want:
d4e5f6g Fix login validation

<b>Step 2: Switch to the target branch</b>
git checkout main
or
git switch main

<b>Step 3: Cherry-pick the commit</b>
git cherry-pick d4e5f6g

Git creates a new commit on main with the same changes.
<b>Before:</b>
feature
A -- B -- C
main
A

<b>After:</b>
feature
A -- B -- C
main
A -- B'

<b>B'</b> is a new commit with a different commit ID but the same changes as <b>B</b>.


<b>Cherry-pick multiple commits</b>
Pick individual commits
git cherry-pick abc123 def456 ghi789

Pick a range of commits
git cherry-pick A^..D

This includes:
A
B
C
D

<b>If there are conflicts</b>
Git pauses and shows conflict files.
Resolve the conflicts, then run:

git add .
git cherry-pick --continue

To cancel the cherry-pick:
git cherry-pick --abort

<b>Common use cases</b>
1. Move a bug fix to another branch
feature
|
|-- Bug Fix
|-- New Feature

Only move the bug fix to main.
`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Stash",
            note: [
                {
                    text1: `<b>git stash</b> is used to <b>temporarily save your uncommitted changes</b> (both staged and unstaged) without committing them. This lets you switch branches, pull changes, or work on something else, then come back later and restore your work.
                    
                    git stash is a handy Git command that temporarily shelves (or "stashes") changes you've made to your working directory so you can work on something else, without needing to commit unfinished work.
                    
                    When you run git stash, it takes your uncommitted changes (both staged and unstaged) and saves them on a stack of unfinished changes, reverting your working directory to match the last commit.
                    
                    <b>1. Check your changes</b>
git status
Example:
modified: src/App.js
modified: src/index.css

<b>2. Stash the changes</b>
git stash

Or add a descriptive message:
git stash push -m "Working on login feature"
Now your working directory becomes clean.

<b>View all stashes</b>
git stash list

Example:
stash@{0}: On feature/login: Working on login feature
stash@{1}: On main: Fix navbar issue

<b>Apply the latest stash</b>
git stash apply
This restores the changes but keeps the stash in the stash list.

<b>Apply a specific stash</b>
git stash apply stash@{1}

<b>Apply and remove the stash</b>
git stash pop
This applies the most recent stashed changes back into your working directory and removes them from the stash list. (If you want to apply them without removing them from the list, use git stash apply instead).
-> Restores the changes
-> Removes the stash from the stash list

<b>Delete a stash</b>
Delete one stash:--
git stash drop stash@{0}

Delete all stashes:--
git stash clear

<b>Discard a stash</b>:
Bash
git stash drop

<b>Create a new branch from a stash</b>
Very useful if you decide the stashed work should be on a separate branch.
git stash branch feature/new-work stash@{0}
`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "untracked files",
            note: [
                {
                    text1: `<b>Untracked files</b> are files that exist in your working directory but are not yet being tracked by Git.
                    
                    `,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "git reset",
            note: [
                {
                    definition: `<b>git reset</b> is a Git command used to move the current branch pointer (<b>HEAD</b>) to a specified commit, optionally modifying the staging area and working directory depending on the reset mode.`,
                    text1: `
                    <b>git reset</b> is used to move the current branch to a previous or specific commit. It can also update the staging area and working directory depending on whether we use <b>--soft, --mixed</b>, or <b>--hard</b>.    
                    git reset HEAD~1

                    This moves the current branch one commit backward.
                    The important thing to remember:
                    <b>reset</b> = Move the branch pointer to another commit.

                    Then:
                    <b>--soft</b> → keep changes staged
                    <b>--mixed</b> → keep changes unstaged (default)
                    <b>--hard</b> → discard changes
                    `,
                    code1: `// ---------- Reset ----------
                    git reset HEAD~1
                    `
                }
            ]
        },
        {
            id: 1,
            title: "HEAD",
            note: [
                {
                    definition: `<b>HEAD</b> is a pointer/reference that indicates the commit you are currently on. It usually points to the latest commit of the currently checked-out branch.`,
                    text1: `
                    HEAD is a pointer/reference in Git that indicates the commit currently checked out in your working directory
                    
                    HEAD is a reference that points to the currently checked-out commit, usually through the current branch. It represents the current position of the repository in Git history.
                    
                    And remember this relationship:
                    HEAD
                    ↓
                    current branch
                    ↓
                    current commit
                    .
                    `,
                    code1: ``
                }
            ]
        },
                {
            id: 1,
            title: "origin",
            note: [
                {
                    definition: `<b>origin</b> is the default name given to a remote repository when you clone a project from a remote source. It serves as a shorthand reference to that remote repository, allowing you to easily fetch, pull, and push changes.
                    
                    <b>origin</b> is the default name (alias) Git gives to the remote repository when you clone a repository.

(OR)

<b>origin</b> is a remote repository alias used by Git to identify the URL of the repository you cloned from.
`,
                    text1: `
<ol>
  <li>
    <strong>It’s a Default Alias:</strong>
    When you run
    <span style="font-family: 'Courier New', monospace;">git clone &lt;url&gt;</span>,
    Git automatically creates a shorthand bookmark named
    <span style="font-family: 'Courier New', monospace;">origin</span>
    pointing to that specific URL so you don't have to type out the full web address every time.
  </li>
  <li>
    <strong>It Saves Time:</strong>
    Instead of typing
    <span style="font-family: 'Courier New', monospace;">git push https://github.com/username/repository.git main</span>,
    you simply type
    <span style="font-family: 'Courier New', monospace;">git push origin main</span>.
  </li>
  <li>
    <strong>It’s Customizable:</strong>
    While <span style="font-family: 'Courier New', monospace;">origin</span> is the conventional default name, it isn't hardcoded. You can rename it
    or even add multiple remotes (e.g.,
    <span style="font-family: 'Courier New', monospace;">upstream</span>,
    <span style="font-family: 'Courier New', monospace;">backup</span>)
    if you are working with forks or multiple servers.
  </li>
</ol>
                    `,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "git reset --soft origin/main",
            note: [
                {
                    definition: `<b>git reset --soft origin/main</b> moves the current branch pointer to the commit pointed to by <b>origin/main</b>, while keeping all changes from the removed commits staged in the index. It does not modify the working directory, so your files remain unchanged.
                    
                    <b>git reset --soft origin/main</b>  moves your current branch back to origin/main, but keeps all your local changes staged.
                                    (OR)
                    "Move my branch to origin/main, but don't lose my changes; keep them ready to commit."
                    `,
                    text1: `
                    <b>git reset --soft origin/main</b> moves the current branch to origin/main while keeping the changes from the removed commits staged, without modifying the working directory.

                    <pre style="margin: 0; text-align: left; white-space: pre; overflow-x: auto;">
                    git      reset     --soft     origin/main
                    │        │         │          │
                    │        │         │          └─ Target commit
                    │        │         └─ Keep changes staged
                    │        └─ Move current branch/HEAD
                    └─ Git command</pre>
                    
                    <b>git reset</b>
Means:
Move the current branch pointer to another commit.
<b>--soft</b>
Means:
Move the branch pointer, but keep the changes between the old position and the new position staged.
<b>origin/main</b>
This is the remote-tracking branch representing the main branch on the origin remote.
So the complete meaning is:
Move my current local branch to <b>origin/main</b>, while keeping all changes from my removed local commits staged.

How <b>git reset --soft origin/main</b> works
1) Git moves the current branch pointer to the commit pointed to by origin/main.
2) The changes introduced by the commits that are no longer part of the branch are kept in the staging area (index). OR (The changes that were in the commits that are now "removed" from the branch are kept in the staging area (index).)
3) The working directory remains unchanged, so your files still contain all those changes.    

<b>Why would you do this?</b>
One common reason is to <b>combine several local commits into one clean commit.</b>

<b>Very important: origin/main is NOT your local main</b>
This distinction is important for interviews.
<b>origin/main</b>  → remote-tracking reference
<b>main        </b> → your local branch

<b>--soft</b>  → move HEAD, keep changes STAGED
<b>--mixed</b> → move HEAD, keep changes UNSTAGED
<b>--hard</b>  → move HEAD, DELETE changes`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "Linux (Must Know)",
            title: "class",
            note: [
                {
                    text1: `ls
cd
pwd
grep
find
tail -f app.log
ps -ef
top
chmod
chown
systemctl
scp
ssh`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Linux operations",
            note: [
                {
                    interview: `<b>Interview Q: How would you investigate a Linux service that is failing?</b><br>
Check whether the service is active, inspect its recent systemd journal, confirm the process and listening port, and check disk/memory pressure. Then compare the failure time with application and deployment logs. Make one change at a time and verify service health afterward.`,
                    definition: `<b>Linux operations</b> means managing a server through its shell: navigating files, inspecting processes and logs, controlling services, understanding users and permissions, and troubleshooting resource or network problems.`,
                    text1: `<b>Useful commands and when to use them</b>
<b>pwd / ls / cd</b> — identify the current directory and navigate.
<b>grep / find</b> — search log text or locate files; narrow searches to the relevant directory.
<b>tail -f</b> — follow a log while reproducing a problem.
<b>ps / top</b> — inspect processes and resource use.
<b>systemctl status</b> — inspect a systemd service; <b>journalctl -u</b> reads its logs.
<b>df -h / free -h</b> — check filesystem and memory capacity.
<b>chmod / chown</b> — change permissions and ownership. Grant only the access the process needs; avoid <b>chmod 777</b>.
<b>ssh / scp</b> — securely administer a remote host and copy files.

<b>Real-time scenario</b>: after deploying an API to an EC2 Linux host, users report errors. Check the service state and recent journal entries first, then verify resource capacity and the application's health endpoint. Do not print credentials or copy production secrets into a terminal transcript.`,
                    code1: `#!/usr/bin/env bash
set -euo pipefail

SERVICE_NAME="\${1:-notes-api}"
LOG_LINES="\${2:-50}"

echo "Checking service: $SERVICE_NAME"
if systemctl is-active --quiet "$SERVICE_NAME"; then
  echo "Service is active"
else
  echo "Service is not active"
fi

echo
echo "Recent service logs:"
sudo journalctl -u "$SERVICE_NAME" -n "$LOG_LINES" --no-pager

echo
echo "Filesystem capacity:"
df -h

echo
echo "Memory capacity:"
free -h`
                }
            ]
        },
        {
            id: 1,
            section: "Maven/Gradle",
            title: "class",
            note: [
                {
                    text1: `For Spring Boot:

mvn clean install
mvn test
mvn spring-boot:run

You should understand:

Dependencies
Plugins
Build lifecycle
Profiles`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Maven and Gradle build workflow",
            note: [
                {
                    interview: `<b>Interview Q: What does a Java build tool do?</b><br>
A build tool resolves dependencies, compiles source, runs tests, packages artifacts, and can publish or verify them. Maven describes a conventional lifecycle in <b>pom.xml</b>; Gradle provides a programmable build using Groovy or Kotlin DSL. The Maven/Gradle wrapper files pin the build-tool version so local and CI builds use the same tool.`,
                    definition: `<b>Maven</b> and <b>Gradle</b> automate repeatable Java project builds. A build lifecycle turns source into a tested artifact such as a JAR; dependency declarations and plugins describe libraries and build steps.`,
                    text1: `<b>Maven lifecycle</b>: <b>validate → compile → test → package → verify → install → deploy</b>. For a normal CI check, <b>./mvnw clean verify</b> removes old output, builds the project, runs tests, and verifies the package. <b>install</b> also puts the artifact in the local Maven repository.

<b>Gradle tasks</b> form a task graph; common tasks include <b>clean</b>, <b>test</b>, <b>build</b>, and <b>bootJar</b>. Prefer the wrapper (<b>./gradlew</b>) rather than relying on a machine-wide Gradle installation.

Keep dependency versions controlled by a parent/BOM or version catalog, commit the wrapper files, and run tests in CI. Use profiles or Gradle properties for environment-specific build settings; do not put production credentials in a build file.`,
                    code1: `# Maven wrapper commands
./mvnw --version
./mvnw --batch-mode clean test
./mvnw --batch-mode clean verify
./mvnw --batch-mode spring-boot:run

# Example pom.xml for a Spring Boot application
&lt;project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd"&gt;
  &lt;modelVersion&gt;4.0.0&lt;/modelVersion&gt;
  &lt;parent&gt;
    &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
    &lt;artifactId&gt;spring-boot-starter-parent&lt;/artifactId&gt;
    &lt;version&gt;3.5.0&lt;/version&gt;
    &lt;relativePath/&gt;
  &lt;/parent&gt;
  &lt;groupId&gt;com.example&lt;/groupId&gt;
  &lt;artifactId&gt;notes-api&lt;/artifactId&gt;
  &lt;version&gt;1.0.0&lt;/version&gt;
  &lt;properties&gt;
    &lt;java.version&gt;21&lt;/java.version&gt;
  &lt;/properties&gt;
  &lt;dependencies&gt;
    &lt;dependency&gt;
      &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
      &lt;artifactId&gt;spring-boot-starter-web&lt;/artifactId&gt;
    &lt;/dependency&gt;
    &lt;dependency&gt;
      &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
      &lt;artifactId&gt;spring-boot-starter-test&lt;/artifactId&gt;
      &lt;scope&gt;test&lt;/scope&gt;
    &lt;/dependency&gt;
  &lt;/dependencies&gt;
  &lt;build&gt;
    &lt;plugins&gt;
      &lt;plugin&gt;
        &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
        &lt;artifactId&gt;spring-boot-maven-plugin&lt;/artifactId&gt;
      &lt;/plugin&gt;
    &lt;/plugins&gt;
  &lt;/build&gt;
&lt;/project&gt;

# Equivalent Gradle Kotlin DSL essentials (build.gradle.kts)
plugins {
    java
    id("org.springframework.boot") version "3.5.0"
    id("io.spring.dependency-management") version "1.1.7"
}

group = "com.example"
version = "1.0.0"
java {
    toolchain { languageVersion.set(JavaLanguageVersion.of(21)) }
}
repositories { mavenCentral() }
dependencies {
    implementation("org.springframework.boot:spring-boot-starter-web")
    testImplementation("org.springframework.boot:spring-boot-starter-test")
}
tasks.test { useJUnitPlatform() }

# Gradle wrapper commands
./gradlew clean test
./gradlew clean build`
                }
            ]
        },
        {
            id: 1,
            section: "Docker (Must Master)",
            title: "class",
            note: [
                {
                    text1: `Spring Boot Dockerfile

FROM eclipse-temurin:21

COPY target/app.jar app.jar

ENTRYPOINT ["java","-jar","app.jar"]

Build:

docker build -t my-app .

Run:

docker run -p 8080:8080 my-app

You should also know:

Docker Compose
Container networking
Volumes
Environment variables`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Docker images and Compose",
            note: [
                {
                    interview: `<b>Interview Q: What is the difference between an image and a container?</b><br>
An image is an immutable template containing application files and runtime dependencies. A container is an isolated running instance of an image. Containers should be replaceable; persist state in a managed service or a volume, not in the container's writable layer.`,
                    definition: `<b>Docker</b> packages an application and its runtime into an image. <b>Docker Compose</b> describes related local services—such as an API and database—in one YAML file, including their ports, environment, health checks, volumes, and network.`,
                    text1: `<b>Real-time application example</b>: build a Spring Boot JAR in a builder stage, copy only the JAR into a smaller Java runtime image, then start the API and PostgreSQL together with Compose.

The API reaches the database by its Compose service name (<b>db</b>), not <b>localhost</b>. A named volume keeps database files when the database container is replaced. Compose waits for the database health check before starting the API.

Do not bake passwords or cloud credentials into an image or commit them in a Compose file. Supply local-only values through an ignored <b>.env</b> file; use a secret manager in deployed environments. <b>docker compose down</b> stops services but keeps named volumes; only remove a volume when you intentionally want to delete its data.`,
                    code1: `# Dockerfile: build the JAR, then run it in a smaller runtime image
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN chmod +x mvnw && ./mvnw --batch-mode dependency:go-offline
COPY src ./src
RUN ./mvnw --batch-mode clean package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /workspace/target/*.jar app.jar
USER 10001:10001
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]

# compose.yaml
services:
  api:
    build: .
    ports:
      - "\${APP_PORT:-8080}:8080"
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/notes
      SPRING_DATASOURCE_USERNAME: notes_user
      SPRING_DATASOURCE_PASSWORD: \${POSTGRES_PASSWORD:?Set POSTGRES_PASSWORD in your local .env}
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: notes
      POSTGRES_USER: notes_user
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?Set POSTGRES_PASSWORD in your local .env}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U notes_user -d notes"]
      interval: 5s
      timeout: 3s
      retries: 10
volumes:
  postgres_data:

# Run locally; keep .env out of version control
docker compose config
docker compose up --build -d
docker compose ps
docker compose logs -f api
docker compose down`
                }
            ]
        },
        {
            id: 1,
            section: "Jenkins CI/CD (Good to Know)",
            title: "class",
            note: [
                {
                    text1: `Basic pipeline knowledge is enough:

pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                sh 'mvn clean install'
            }
        }

        stage('Test') {
            steps {
                sh 'mvn test'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker compose up -d'
            }
        }
    }
}`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Jenkins declarative pipeline",
            note: [
                {
                    interview: `<b>Interview Q: What is a Jenkins Pipeline?</b><br>
A Pipeline is version-controlled automation that describes stages such as checkout, build, test, package, and deploy. Declarative Pipeline uses a structured <b>Jenkinsfile</b>. Jenkins agents execute the steps; plugins provide integrations such as Git, JUnit, and Docker.`,
                    definition: `<b>Jenkins</b> is an automation server that runs CI/CD jobs. A <b>Jenkinsfile</b> defines a pipeline as code so the build and release steps can be reviewed and versioned with the application.`,
                    text1: `<b>Real-time CI/CD flow</b>
1. A developer pushes a commit or opens a PR.
2. Jenkins checks out the exact revision and runs the project's wrapper build and tests.
3. Test reports are published even when a test fails; the pipeline then marks the build accordingly.
4. On the main branch only, Jenkins builds and pushes a container image.

Run Jenkins on an agent with the required JDK, Maven wrapper support, and Docker access. Configure the registry credential in Jenkins Credentials and refer to its ID from the pipeline; never put a password or access token in the Jenkinsfile. Protect production deployment with branch rules and an approval gate.`,
                    code1: `// Jenkinsfile (Declarative Pipeline)
pipeline {
  agent any

  tools {
    jdk 'temurin-21'
    maven 'maven-3.9'
  }

  environment {
    IMAGE_NAME = 'registry.example.com/team/notes-api'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Build and test') {
      steps {
        sh './mvnw --batch-mode clean verify'
      }
    }

    stage('Build and publish image') {
      when {
        branch 'main'
      }
      steps {
        script {
          docker.withRegistry('https://registry.example.com', 'registry-credentials') {
            def image = docker.build("\${IMAGE_NAME}:\${BUILD_NUMBER}")
            image.push()
          }
        }
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: 'target/surefire-reports/*.xml'
      archiveArtifacts allowEmptyArchive: true, artifacts: 'target/*.jar'
    }
  }
}`
                }
            ]
        },
        {
            id: 1,
            section: "AWS",
            title: "class",
            note: [
                {
                    text1: `Learn:

Amazon Web Services EC2
S3
RDS
IAM
Security Groups
Route 53
Elastic Beanstalk (optional)

You should be able to:

Launch a Linux server
Deploy Spring Boot applications
Configure a database
Upload files to S3`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "AWS application deployment basics",
            note: [
                {
                    interview: `<b>Interview Q: How should an application on EC2 access AWS services?</b><br>
Attach a least-privilege IAM role to the EC2 instance and let the AWS SDK or CLI obtain temporary credentials from that role. Do not copy long-lived IAM user access keys onto the server or commit them to source control.`,
                    definition: `<b>AWS</b> provides infrastructure and managed services. For a common web application, <b>EC2</b> runs the application, <b>RDS</b> manages a relational database, <b>S3</b> stores objects and build artifacts, <b>IAM</b> controls access, and <b>CloudWatch</b> collects logs and metrics.`,
                    text1: `<b>Typical deployment layout</b>
<b>VPC</b> — the application's isolated network, divided into subnets.
<b>Security groups</b> — stateful firewall rules; expose only required ports. Keep the database private and allow its database port only from the application security group.
<b>EC2</b> — runs the service; attach an IAM instance role for AWS API access.
<b>RDS</b> — managed database with backups and private networking; keep its password in a managed secret store and inject it at runtime.
<b>S3</b> — object storage for uploads or versioned release artifacts; use bucket policies and encryption.
<b>Route 53 / load balancer</b> — route user traffic to healthy application instances. Use HTTPS and health checks.
<b>CloudWatch</b> — collect application/system logs, metrics, and alarms.

<b>Real-time example</b>: CI builds and tests a Spring Boot JAR, then uploads a versioned artifact to an approved S3 bucket. An EC2 service retrieves that artifact using its instance role. The app connects to a private RDS endpoint using runtime configuration. This example only inspects the active AWS identity and uploads an artifact; it does not create or delete cloud infrastructure.`,
                    code1: `# Authenticate through AWS SSO or an attached IAM role.
# Do not place access keys in this script or in the repository.
aws sts get-caller-identity
aws configure list

# Build and test the application
./mvnw --batch-mode clean verify

# Set these values in the CI job or shell environment.
# ARTIFACT_BUCKET must name an approved bucket you can write to.
: "\${ARTIFACT_BUCKET:?Set ARTIFACT_BUCKET}"
: "\${GIT_COMMIT:?Set GIT_COMMIT to the commit being released}"

# Upload a versioned artifact; do not overwrite a shared "latest" release.
aws s3 cp target/notes-api.jar \\
  "s3://$ARTIFACT_BUCKET/releases/notes-api-$GIT_COMMIT.jar"

# On the EC2 host, configure the app through its service manager.
# Provide database credentials through AWS Secrets Manager or an equivalent
# approved secret provider, not a checked-in application.properties file.
export SPRING_PROFILES_ACTIVE=production
export SPRING_DATASOURCE_URL="jdbc:postgresql://db.internal.example:5432/notes"
sudo systemctl restart notes-api
sudo systemctl status notes-api --no-pager`
                }
            ]
        },
        {
            id: 1,
            section: "Kubernetes",
            title: "class",
            note: [
                {
                    text1: `Just understand:

Pods
Deployments
Services
ConfigMaps
Secrets

Example:

kubectl get pods
kubectl get services
kubectl logs app-pod`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Kubernetes deployments and services",
            note: [
                {
                    interview: `<b>Interview Q: What is the difference between a Pod, Deployment, and Service?</b><br>
A Pod runs one or more tightly coupled containers. A Deployment declares the desired number and version of interchangeable Pods and manages rollouts. A Service gives a stable network endpoint for a changing set of Pods.`,
                    definition: `<b>Kubernetes</b> orchestrates containerized applications across a cluster. You declare the desired state in manifests; controllers continuously reconcile the actual cluster state toward that declaration.`,
                    text1: `<b>Core resources</b>
<b>Pod</b> — the smallest schedulable unit; usually contains the application container.
<b>Deployment</b> — manages replicas, replacement, and rolling updates for stateless workloads.
<b>Service</b> — stable in-cluster networking to matching Pods.
<b>ConfigMap</b> — non-sensitive runtime configuration.
<b>Secret</b> — sensitive values; restrict access with RBAC and use encryption at rest or an external secret provider.
<b>Requests and limits</b> — help the scheduler place workloads and constrain resource consumption.
<b>Readiness probe</b> — decides when a Pod can receive traffic. <b>Liveness probe</b> — restarts a container that is stuck.

<b>Real-time deployment flow</b>: publish an immutable image tag in CI, update the Deployment, wait for the rollout, check Pod events/logs, and roll back if health checks fail. Do not use a mutable tag such as <b>latest</b> for a production release. The manifest below assumes a namespace and a runtime Secret already exist; it contains no real credentials.`,
                    code1: `# notes-api.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: notes-api
  namespace: notes
spec:
  replicas: 2
  selector:
    matchLabels:
      app: notes-api
  strategy:
    type: RollingUpdate
  template:
    metadata:
      labels:
        app: notes-api
    spec:
      containers:
        - name: notes-api
          image: registry.example.com/team/notes-api:1.0.0
          ports:
            - name: http
              containerPort: 8080
          env:
            - name: SPRING_PROFILES_ACTIVE
              value: production
            - name: SPRING_DATASOURCE_URL
              valueFrom:
                secretKeyRef:
                  name: notes-api-runtime
                  key: datasource-url
            - name: SPRING_DATASOURCE_USERNAME
              valueFrom:
                secretKeyRef:
                  name: notes-api-runtime
                  key: datasource-username
            - name: SPRING_DATASOURCE_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: notes-api-runtime
                  key: datasource-password
          resources:
            requests:
              cpu: 100m
              memory: 256Mi
            limits:
              cpu: 500m
              memory: 512Mi
          readinessProbe:
            httpGet:
              path: /actuator/health/readiness
              port: http
            initialDelaySeconds: 10
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /actuator/health/liveness
              port: http
            initialDelaySeconds: 30
            periodSeconds: 10
---
apiVersion: v1
kind: Service
metadata:
  name: notes-api
  namespace: notes
spec:
  type: ClusterIP
  selector:
    app: notes-api
  ports:
    - name: http
      port: 80
      targetPort: http

# Create the namespace if it does not exist, then apply the release.
kubectl create namespace notes --dry-run=client -o yaml | kubectl apply -f -
kubectl apply -f notes-api.yaml
kubectl rollout status deployment/notes-api -n notes
kubectl get pods,services -n notes
kubectl logs deployment/notes-api -n notes --tail=100

# Roll back the deployment if the release is unhealthy.
kubectl rollout undo deployment/notes-api -n notes`
                }
            ]
        },

    ]
}





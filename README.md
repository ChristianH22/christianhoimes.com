# christianhoimes.com

Personal site, built with Jekyll and hosted free on GitHub Pages. Every push to `main` redeploys the site in about a minute.

## Add an essay

1. Create a file in `_essays/`, e.g. `_essays/my-new-essay.md`. The file name becomes the URL: `christianhoimes.com/essays/my-new-essay/`.
2. Start it with this header, then write in Markdown below it:

   ```markdown
   ---
   title: "My New Essay"
   date: 2026-12-01
   description: "A one-sentence subtitle shown under the title and on the Essays page."
   ---

   First paragraph here. **Bold**, *italic*, [a link](https://example.com).

   ## A section heading

   ![Image description](/assets/images/essays/my-new-essay/1.jpg)
   ```

3. Put any images in `assets/images/essays/<essay-name>/`.
4. Commit and push:

   ```bash
   git add -A && git commit -m "Add essay: My New Essay" && git push
   ```

It appears on the Essays page and in the home page's "Recent essays" list automatically, sorted by `date`.

You can also do all of this in the browser on github.com: open the `_essays` folder, choose **Add file → Create new file**, paste the header, write, and **Commit**.

## Add or edit a project

Edit `_data/projects.yml`. Each project is a block of a few lines; the order in the file is the order on the page.

## Edit the bio

Edit `index.html`. Change the photo by replacing `assets/images/christian.jpg`.

## Change links (email, LinkedIn, GitHub, Substack)

Edit the `author:` section in `_config.yml`.

## Preview locally (optional)

With Docker running:

```bash
docker run --rm -it -p 4000:4000 -v "$PWD:/srv/jekyll" jekyll/jekyll:4 sh -c "bundle install && bundle exec jekyll serve --host 0.0.0.0"
```

Then open http://localhost:4000.

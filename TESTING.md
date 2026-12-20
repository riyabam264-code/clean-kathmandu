# Browser testing checklist

Test the site through Live Server or its HTTPS GitHub Pages URL.

- Search by provider name, location and service type.
- Select every category and then combine a category with a search term.
- Sort by most reviews and fewest reviews.
- Save and remove favourites, then refresh the page.
- Tick Favourites only with and without saved records.
- Submit the form empty; confirm field-level errors.
- Submit valid data; confirm the card appears and stays after refresh.
- Search for a phrase with no matches; confirm the friendly empty-state message.
- Temporarily rename `data.json`; confirm the fetch error message, then restore it.
- Test at 360 px and 1280 px wide.
- Use Tab, Shift+Tab, Enter and Space to operate the page without a mouse.
- Run Lighthouse on the deployed site and save the genuine report screenshot as `lighthouse.png`.

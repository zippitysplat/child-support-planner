FROM nginx:alpine
COPY index.html styles.css app.js calculator.js bonus-chart.json /usr/share/nginx/html/

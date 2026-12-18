<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
	xmlns:atom="http://www.w3.org/2005/Atom" exclude-result-prefixes="atom">

	<xsl:output method="html" encoding="UTF-8"/>

	<xsl:template match="/atom:feed">
		<html lang="{@xml:lang}">
			<head>
				<title><xsl:value-of select="atom:title"/> — Atom feed</title>
				<meta name="viewport" content="width=device-width, initial-scale=1"/>
				<style>
					body {

						max-width: 42rem;

						font: 1rem/1.6 system-ui, sans-serif;

						color: #102b49;

						margin: 2rem auto;
						padding: 0 1rem;
					}

					a {
						color: #173d69;
					}
				</style>
			</head>

			<body>
				<main>
					<h1><xsl:value-of select="atom:title"/></h1>
					<p><xsl:value-of select="atom:subtitle"/></p>
					<p>Copy this page’s URL into your <a href="https://aboutfeeds.com/">feed reader</a> to receive full posts.</p>

					<h2>Recent posts</h2>
					<ul>
						<xsl:for-each select="atom:entry">
							<li>
								<a href="{atom:link/@href}"><xsl:value-of select="atom:title"/></a>
								<time datetime="{atom:updated}"><xsl:value-of select="substring(atom:updated, 1, 10)"/></time>
							</li>
						</xsl:for-each>
					</ul>

					<a href="{atom:link[not(@rel)]/@href}">Visit website</a>
				</main>
			</body>
		</html>
	</xsl:template>
</xsl:stylesheet>

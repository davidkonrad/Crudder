<?php
/**
 * crudder prepared functions
 *
 * Prepared backend operations
 * (c) 2019- David Konrad, <davidkonrad at gmail com>
 *
 * @license Licensed under the MIT License; see LICENSE
 */

//example functions used by test/test.js
include 'test/Test.php';

//trait used by the encrypt plugin
include 'plugins/encrypt/Encrypt.php';

trait Prepared {
	use Test, Encrypt;

	function GetTopCustomers() {
	  $offset = $this->param('offset') ? $this->param('offset') : 0;
	  $limit = $this->param('limit') ? $this->param('limit') : 10;
$SQL = <<<SQL
	  select sum(i.Total) as total, c.FirstName, c.LastName from Invoice i
	  left join Customer c on c.CustomerId = i.CustomerId
	  group by i.CustomerId 
	  order by total desc 
	  limit $limit
		offset $offset
	SQL;
	   return $SQL;
	}

	function GetArtistSuggestion() {
		$artist = $this->queryJSON('select * from Artist order by rand() limit 1');
		$artist_obj = json_decode($artist)[0];

$SQL = <<<SQL
	  select a.Title, t.TrackId, t.Name, t.Composer
		from Album a
		left join Track t on t.AlbumId = a.AlbumId
		where a.ArtistId = $artist_obj->ArtistId
		limit 10
	SQL;

		$tracks = $this->queryJSON( $SQL );

		return array(
			'title' => 'Suggested tracks',
			'artist' => $artist_obj->Name,
			'tracks' => json_decode($tracks)
		);
	}

}

?>
